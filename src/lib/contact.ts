// Contact form logic, kept free of Next.js so it can be tested on its own.
import { createHash } from "node:crypto";

export const TOPICS = ["A job opportunity", "A project or consulting", "A question about YuktAI", "Something else"] as const;
export type Topic = (typeof TOPICS)[number];

export type ContactInput = {
  name: string;
  email: string;
  company: string;
  topic: Topic;
  message: string;
  meetingAt: string; // "YYYY-MM-DDTHH:mm" in the visitor's time zone, or ""
  timeZone: string;
};

const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,24}$/;
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max) : "");
// Same as clean(), but also drops CR/LF. Used for name/company: they go into the
// email's replyTo/subject headers, where an embedded newline could otherwise be
// used to inject extra headers or recipients.
const cleanLine = (v: unknown, max: number) => clean(v, max).replace(/[\r\n]+/g, " ");

/** Checks a submitted form. Returns the cleaned fields, or a message for each field that needs fixing. */
export function validate(body: unknown): { ok: true; data: ContactInput } | { ok: false; errors: Record<string, string> } {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const data: ContactInput = {
    name: cleanLine(b.name, 100),
    email: clean(b.email, 254).toLowerCase(),
    company: cleanLine(b.company, 120),
    topic: (TOPICS as readonly string[]).includes(String(b.topic)) ? (b.topic as Topic) : "Something else",
    message: clean(b.message, 4000),
    meetingAt: clean(b.meetingAt, 16),
    timeZone: clean(b.timeZone, 64),
  };
  const errors: Record<string, string> = {};
  if (data.name.length < 2) errors.name = "Enter your name.";
  if (!EMAIL.test(data.email)) errors.email = "Enter an email address like name@example.com.";
  if (data.message.length < 10) errors.message = "Write a message of at least 10 characters.";
  if (data.meetingAt) {
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(data.meetingAt) || Number.isNaN(Date.parse(`${data.meetingAt}:00Z`))) {
      errors.meetingAt = "Choose a date and time, or leave it empty.";
    }
    try { new Intl.DateTimeFormat("en", { timeZone: data.timeZone || "UTC" }); } catch { data.timeZone = "UTC"; }
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

/** One-way hash of the visitor's IP, used only for rate limiting (the IP itself is never stored). */
export const hashIp = (ip: string, salt: string) => createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);

/** The suggested time, converted from the visitor's time zone to UTC. */
export function toUtc(local: string, timeZone: string): Date {
  const guess = new Date(`${local}:00Z`);
  const parts = new Intl.DateTimeFormat("en-US", { timeZone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
    .formatToParts(guess).reduce<Record<string, string>>((a, p) => ((a[p.type] = p.value), a), {});
  const asLocal = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour % 24, +parts.minute);
  return new Date(guess.getTime() - (asLocal - guess.getTime()));
}

const icsDate = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const icsText = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/** A 30-minute calendar event for YOUR calendar only (no attendees, so nobody else is invited). */
export function calendarInvite(d: ContactInput, id: string, owner: string): string {
  const start = toUtc(d.meetingAt, d.timeZone || "UTC");
  const end = new Date(start.getTime() + 30 * 60000);
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//sandeep-miriyala//portfolio//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${id}@portfolio`,
    `DTSTAMP:${icsDate(new Date())}`,
    `DTSTART:${icsDate(start)}`,
    `DTEND:${icsDate(end)}`,
    `SUMMARY:${icsText(`Call with ${d.name}${d.company ? ` (${d.company})` : ""}`)}`,
    `DESCRIPTION:${icsText(`${d.topic}\n\n${d.message}\n\nReply to: ${d.email}\nSuggested time: ${d.meetingAt} (${d.timeZone || "UTC"})\n\nNot confirmed yet: reply to ${d.name} to confirm.`)}`,
    `ORGANIZER:mailto:${owner}`,
    "STATUS:TENTATIVE", "TRANSP:OPAQUE",
    "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Call reminder", "TRIGGER:-PT15M", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ];
  return lines.map((l) => (l.length > 74 ? l.match(/.{1,74}/g)!.join("\r\n ") : l)).join("\r\n") + "\r\n";
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** The email you receive for each message. */
export function notificationEmail(d: ContactInput) {
  const when = d.meetingAt ? `${d.meetingAt.replace("T", " ")} (${d.timeZone || "UTC"})` : "";
  const subject = `Portfolio: ${d.topic} from ${d.name}`.slice(0, 150);
  const text = [`From: ${d.name} <${d.email}>`, d.company ? `Company: ${d.company}` : null, `Topic: ${d.topic}`, when ? `Suggested call: ${when} (30 min, see the attached invite)` : null, "", d.message]
    .filter((x): x is string => typeof x === "string").join("\n");
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#15162B">
<h2 style="margin:0 0 12px;color:#15162B">New message from your portfolio</h2>
<p style="margin:0"><b>${esc(d.name)}</b> &lt;<a href="mailto:${esc(d.email)}">${esc(d.email)}</a>&gt;${d.company ? `<br>${esc(d.company)}` : ""}</p>
<p style="margin:8px 0"><b>Topic:</b> ${esc(d.topic)}${when ? `<br><b>Suggested call:</b> ${esc(when)}, 30 min. Open the attached invite to add it to Google Calendar.` : ""}</p>
<blockquote style="margin:12px 0;padding:12px 16px;background:#EEF0FA;border-left:4px solid #3730A3;white-space:pre-wrap">${esc(d.message)}</blockquote>
<p style="color:#4A4D6B;font-size:13px">Reply to this email to answer ${esc(d.name)} directly.</p></div>`;
  return { subject, text, html };
}
