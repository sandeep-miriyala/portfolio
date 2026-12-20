import { fmtDate } from "@/lib/date";

type Post = { title: string; url: string; where: string; date: string; mins: number };

const FEED_URL = "https://medium.com/feed/@SMiriyala";

// Medium cross-posts to known publications under their own slug, named here for a clean
// label. Anything else falls back to title-casing the slug, so a new publication still
// shows something reasonable without a code change.
const KNOWN_PUBLICATIONS: Record<string, string> = {
  codetodeploy: "CodeToDeploy",
  "ai-in-plain-english": "AI in Plain English",
};

function stripHtml(html: string) {
  return html.replace(/<!\[CDATA\[|\]\]>/g, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function decodeEntities(s: string) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&apos;/g, "'");
}

function publicationName(url: string): string {
  const m = url.match(/^https?:\/\/medium\.com\/([^/?]+)\//);
  if (!m || m[1].startsWith("@")) return "Medium";
  const slug = m[1];
  if (KNOWN_PUBLICATIONS[slug]) return KNOWN_PUBLICATIONS[slug];
  return slug.split("-").map((w) => (w.length <= 3 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1))).join(" ");
}

function tag(xml: string, name: string): string {
  const m = xml.match(new RegExp(`<${name}>([\\s\\S]*?)<\\/${name}>`));
  return m ? m[1] : "";
}

async function getPosts(): Promise<Post[]> {
  try {
    const res = await fetch(FEED_URL, {
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
      next: { revalidate: 21600 }, // 6 hours — new stories show up without a redeploy
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);

    const parsed = items
      .map((item): Post | null => {
        const title = decodeEntities(stripHtml(tag(item, "title")));
        const url = tag(item, "link").trim();
        const pub = new Date(tag(item, "pubDate"));
        if (!title || !url || isNaN(pub.getTime())) return null;
        const date = pub.toISOString().slice(0, 10);
        const words = stripHtml(tag(item, "content:encoded")).split(/\s+/).filter(Boolean).length;
        const mins = Math.max(1, Math.round(words / 200));
        return { title, url, where: publicationName(url), date, mins };
      })
      .filter((p): p is Post => p !== null)
      .sort((a, b) => b.date.localeCompare(a.date));

    // Medium's own feed often lists the same story twice (once from a publication, once
    // re-shared on the personal profile) — keep only the first (newest-dated) copy of each title.
    const seen = new Set<string>();
    return parsed.filter((p) => {
      const key = p.title.toLowerCase().trim();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  } catch {
    return [];
  }
}

export default async function MediumPosts() {
  const posts = await getPosts();
  if (posts.length === 0) return null;
  return (
    <ul className="pf-writing-feed">
      {posts.map((p) => (
        <li key={p.url}>
          <a href={p.url} target="_blank" rel="noopener noreferrer">{p.title}</a>
          <span className="pf-meta">{p.where}, <time dateTime={p.date}>{fmtDate(p.date)}</time>, {p.mins} min read</span>
        </li>
      ))}
    </ul>
  );
}
