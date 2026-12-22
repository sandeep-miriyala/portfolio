import { fmtDate } from "@/lib/date";

type Post = { title: string; url: string; where: string; date: string; mins: number };

// A publication (a "group" on Medium) sometimes doesn't mirror a submitted story back onto the
// personal profile feed, so the personal feed alone can lag behind what's actually published.
// Fetching each known publication's own feed too, then filtering to just this author's posts,
// means a group-published story shows up reliably without waiting on that mirroring.
const FEEDS = [
  "https://medium.com/feed/@SMiriyala",
  "https://medium.com/feed/codetodeploy",
  "https://medium.com/feed/ai-in-plain-english",
];
// Matched loosely (lowercased, whitespace collapsed) against each item's <dc:creator> — Medium's
// own feed has been seen with irregular spacing in that field ("Sandeep  Miriyala").
const AUTHOR_NAME = "sandeep miriyala";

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

async function fetchFeed(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
      next: { revalidate: 21600 }, // 6 hours — new stories show up without a redeploy
    });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

async function getPosts(): Promise<Post[]> {
  const xmls = await Promise.all(FEEDS.map(fetchFeed));
  const normalize = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();

  const parsed = xmls
    .filter((xml): xml is string => xml !== null)
    .flatMap((xml) => [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]))
    .map((item): Post | null => {
      const creator = normalize(stripHtml(tag(item, "dc:creator")));
      if (!creator.includes(AUTHOR_NAME)) return null; // a publication feed also carries other authors' posts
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

  // The same story can appear in more than one of these feeds (the personal profile feed and a
  // publication's own feed, or a story cross-posted to a second profile entry) — keep only the
  // first (newest-dated) copy of each title.
  const seen = new Set<string>();
  return parsed.filter((p) => {
    const key = p.title.toLowerCase().trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export default async function MediumPosts() {
  const posts = await getPosts().catch(() => [] as Post[]);
  // If every feed failed (an outage, a slow regeneration) or genuinely returned nothing, say so
  // with a link rather than leaving a silent, unexplained blank gap under the section heading.
  if (posts.length === 0) {
    return <p className="pf-writing-empty">Stories couldn&apos;t be loaded just now — see them directly on Medium above.</p>;
  }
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
