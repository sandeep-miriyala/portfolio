// POST /api/contact – saves a contact message to MongoDB Atlas and emails it to you.
// Setup (Vercel → Settings → Environment Variables): MONGODB_URI, GMAIL_USER, GMAIL_APP_PASSWORD,
// optional CONTACT_TO (defaults to GMAIL_USER), MONGODB_DB (defaults to "portfolio"), RATE_SALT,
// SMTP_HOST / SMTP_PORT (default Gmail: smtp.gmail.com, 465).
import { MongoClient, type Db } from "mongodb";
import nodemailer from "nodemailer";
import { validate, hashIp, calendarInvite, notificationEmail } from "@/lib/contact";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY = 16_000;
const LIMIT_PER_HOUR = 5;

// One MongoDB connection, reused while the server function stays warm
const g = globalThis as unknown as { _mongo?: Promise<MongoClient>; _indexes?: Promise<unknown> };
async function db(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  g._mongo ??= new MongoClient(uri, { maxPoolSize: 5, serverSelectionTimeoutMS: 8000 }).connect();
  const database = (await g._mongo).db(process.env.MONGODB_DB || "portfolio");
  g._indexes ??= Promise.all([
    database.collection("rate_limits").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    database.collection("rate_limits").createIndex({ key: 1 }),
    database.collection("messages").createIndex({ createdAt: -1 }),
  ]);
  await g._indexes;
  return database;
}

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  // Only accept posts from this website
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return json(403, { error: "Send the form from the website." });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return json(413, { error: "That message is too long." });
  let body: Record<string, unknown>;
  try { body = JSON.parse(raw); } catch { return json(400, { error: "Something went wrong sending the form. Please try again." }); }

  // Hidden field that people never see: if it's filled in, a bot sent this. Pretend it worked.
  if (typeof body.website === "string" && body.website.trim()) return json(200, { ok: true });

  const checked = validate(body);
  if (!checked.ok) return json(422, { error: "Please fix the highlighted fields.", fields: checked.errors });
  const data = checked.data;

  const mailReady = Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
  const database = await db().catch(() => null);
  if (!database && !mailReady) return json(503, { error: "The contact form isn't available right now. Please email me instead." });

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  const key = hashIp(ip, process.env.RATE_SALT || "portfolio");
  const createdAt = new Date();
  let id = `${createdAt.getTime()}-${key.slice(0, 8)}`;
  let saved = false;

  if (database) {
    try {
      const recent = await database.collection("rate_limits").countDocuments({ key, expiresAt: { $gt: createdAt } });
      if (recent >= LIMIT_PER_HOUR) return json(429, { error: "You've sent several messages already. Please try again in an hour or email me." });
      await database.collection("rate_limits").insertOne({ key, expiresAt: new Date(createdAt.getTime() + 3600_000) });
      const r = await database.collection("messages").insertOne({
        ...data,
        createdAt,
        status: "new",
        userAgent: (req.headers.get("user-agent") || "").slice(0, 200),
      });
      id = r.insertedId.toString();
      saved = true;
    } catch {
      saved = false; // still try to email it below
    }
  }

  let emailed = false;
  if (mailReady) {
    try {
      const owner = process.env.CONTACT_TO || process.env.GMAIL_USER!;
      const mail = notificationEmail(data);
      const transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT || 465),
        secure: (process.env.SMTP_PORT || "465") === "465",
        auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
      });
      await transport.sendMail({
        from: `"Portfolio contact form" <${process.env.GMAIL_USER}>`,
        to: owner, // only you; the visitor is never sent anything
        replyTo: `"${data.name.replace(/"/g, "")}" <${data.email}>`,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
        ...(data.meetingAt
          ? { icalEvent: { filename: "call.ics", method: "PUBLISH", content: calendarInvite(data, id, owner) } }
          : {}),
      });
      emailed = true;
      if (saved && database) await database.collection("messages").updateOne({ createdAt, email: data.email }, { $set: { emailed: true } }).catch(() => {});
    } catch {
      emailed = false;
    }
  }

  if (!saved && !emailed) return json(502, { error: "Your message couldn't be sent. Please email me instead." });
  return json(200, { ok: true });
}
