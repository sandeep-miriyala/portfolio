import config from "@config";
import AskMe from "@/components/ui/AskMe";
import CopyEmail from "@/components/ui/CopyEmail";
import BookCall from "@/components/ui/BookCall";
import ContactForm from "@/components/ui/ContactForm";
import Logo from "@/components/yuktai/Logo";
import { WRITING, MEDIUM_PROFILE, STORY_COUNT } from "@/data/writing";
import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  AccessibilityIcon, CodeIcon, UsersIcon, ExternalIcon, SendIcon, ChatIcon, CalendarIcon,
  SearchIcon, ShieldCheckIcon, LayoutIcon, StorageIcon, IntegrationIcon, BrainIcon, ApiIcon, PenIcon,
} from "@yuktishaalaa/yuktai/icons";

const { email, linkedin, github, medium, xerj, booking } = config.contact;

// Your photo: put a square image at public/photo.jpg (or .webp / .png). Until then the "SM" logo shows.
const PHOTO = ["photo.webp", "photo.jpg", "photo.png"].find((f) => existsSync(join(process.cwd(), "public", f)));

const PROFILES = [
  { label: "GitHub", href: github },
  { label: "Medium", href: medium },
  { label: "LinkedIn", href: linkedin },
  { label: "XERJ Corpus Hub", href: xerj },
];
const fmtDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const GROUP_ICON: Record<string, typeof CodeIcon> = { dotnet: ApiIcon, python: CodeIcon, a11y: AccessibilityIcon, ai: BrainIcon, lead: UsersIcon };
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// One place for the facts used across the page (and read by the assistant)
const YEARS = "13+";

const FACTS = [
  { term: "Experience", value: `${YEARS} years in enterprise software` },
  { term: "Leading teams", value: "Technical Lead since 2021" },
  { term: "Domains", value: "Banking, healthcare, telecom, insurance, shipping" },
  { term: "Certified", value: "Generative AI, IIT Patna (2026)" },
];

// The stack map: how the pieces I specialise in fit together in one system
const STACK = [
  { id: "ui", icon: LayoutIcon, name: "Next.js front end", detail: "TypeScript, server components, WCAG 2.2 AA" },
  { id: "api", icon: ApiIcon, name: "ASP.NET Core API", detail: "C#, Web API, xUnit tests" },
  { id: "db", icon: StorageIcon, name: "SQL Server", detail: "Relational data and T-SQL" },
  { id: "ai", icon: BrainIcon, name: "RAG service", detail: "LangChain, LangGraph, FastAPI, vector search" },
];

const SPECIALISMS = [
  {
    icon: ApiIcon,
    title: ".NET Core and ASP.NET Core",
    text: "APIs, services and distributed systems in C# for business-critical software in banking, healthcare, telecom, insurance and shipping.",
  },
  {
    icon: LayoutIcon,
    title: "Next.js",
    text: "Fast, server-rendered front ends in Next.js and TypeScript, built as installable web apps that work well on phones.",
  },
  {
    icon: StorageIcon,
    title: "SQL Server",
    text: "Relational data and T-SQL on SQL Server, plus PostgreSQL with pgvector when an app needs vector search for RAG.",
  },
  {
    icon: BrainIcon,
    title: "RAG and LangChain",
    text: "Retrieval-augmented generation with LangChain and LangGraph, served from Python FastAPI and connected to .NET apps. Certified in Generative AI by IIT Patna (2026).",
  },
  {
    icon: AccessibilityIcon,
    title: "WCAG 2.2 accessibility",
    text: "Apps that work with keyboards, screen readers, zoom and high contrast, checked with automated audits and Playwright tests. Creator of the YuktAI accessibility toolkit.",
  },
  {
    icon: UsersIcon,
    title: "Technical leadership",
    text: "Leading engineering teams since 2021 across .NET, Next.js and SQL Server, delivering with Azure DevOps and GitHub Actions.",
  },
];

const SKILLS = [
  { icon: CodeIcon, title: ".NET", items: ["C# and .NET Core", "ASP.NET Core Web API", "xUnit"] },
  { icon: LayoutIcon, title: "Front end", items: ["Next.js", "TypeScript", "JavaScript", "Progressive Web Apps"] },
  { icon: StorageIcon, title: "Data", items: ["SQL Server and T-SQL", "PostgreSQL and pgvector", "Redis"] },
  { icon: BrainIcon, title: "AI", items: ["RAG", "LangChain and LangGraph", "Python and FastAPI", "MCP"] },
  { icon: ShieldCheckIcon, title: "Accessibility", items: ["WCAG 2.2 (AA and AAA)", "ARIA and keyboard access", "Screen-reader testing", "Automated audits"] },
  { icon: IntegrationIcon, title: "Delivery", items: ["Azure DevOps", "GitHub Actions", "Playwright"] },
];

const PACKAGES = [
  { name: "@yuktishaalaa/yuktai", cmd: "npm i @yuktishaalaa/yuktai", text: "Core toolkit: WCAG 2.2 tools, 80+ UI components, 163 icons and a Rust/WebAssembly data grid." },
  { name: "@yuktishaalaa/assistant", cmd: "npm i @yuktishaalaa/assistant", text: "Drop-in accessibility panel and \"Ask this page\" assistant for any website." },
  { name: "@yuktishaalaa/a11y", cmd: "npm i @yuktishaalaa/a11y", text: "Standalone WCAG 2.2 engine: contrast, dyslexia font, colour-blind filters and an audit." },
  { name: "create-yuktai", cmd: "npm create yuktai@latest", text: "Creates a new accessible Next.js app in one command. This site started with it." },
];

const FAQ = [
  {
    q: "Where can I read Sandeep's articles?",
    a: "On Medium at medium.com/@SMiriyala, including the CodeToDeploy publication: .NET and data architecture, a Python learning series for .NET developers, accessibility, and RAG.",
  },
  {
    q: "How many years of experience does Sandeep have?",
    a: `${YEARS} years in enterprise software, mostly in .NET, across banking, healthcare, telecom, insurance and shipping. He has been a Technical Lead since 2021.`,
  },
  {
    q: "What does Sandeep specialise in?",
    a: ".NET Core and ASP.NET Core APIs, Next.js front ends, SQL Server, RAG with LangChain and LangGraph, and WCAG 2.2 accessibility.",
  },
  {
    q: "Is Sandeep open to new roles?",
    a: "Yes. He is looking for .NET architecture, Technical Lead and full-stack roles (.NET Core with Next.js), including roles that add RAG and LangChain to enterprise apps.",
  },
  {
    q: "What AI experience does he have?",
    a: "He builds RAG pipelines and agents with LangChain and LangGraph on Python FastAPI, connected to .NET apps, in projects such as AI Job Finder. He is certified in Generative AI by IIT Patna (2026).",
  },
  {
    q: "What accessibility work has he done?",
    a: "He builds apps to WCAG 2.2 and created YuktAI, an open-source accessibility toolkit with a WCAG 2.2 engine, an accessibility panel and an audit. This site uses it.",
  },
  {
    q: "How can I book a call or contact Sandeep?",
    a: `Use Book a 30-minute call or the contact form on this page, email ${email}, or connect on LinkedIn.`,
  },
];

export default function Home() {
  return (
    <>
      <section className="wrap hero pf-hero" aria-labelledby="pf-title">
        <div className="pf-hero-grid">
        <div>
        <p className="pf-status"><i aria-hidden="true" />Sandeep Miriyala, Technical Lead. Open to new roles.</p>
        <h1 id="pf-title" className="pf-name">Enterprise apps that everyone can use.</h1>
        <p className="pf-lede">
          I&apos;ve spent {YEARS} years building business software. I lead teams that ship fast, accessible apps with
          .NET Core, Next.js and SQL Server, and add AI with RAG and LangChain where it helps.
        </p>
        <div className="btn-row">
          <a className="btn primary" href="#book"><CalendarIcon size={18} aria-hidden="true" /><span>Book a 30-minute call</span></a>
          <a className="btn" href={`mailto:${email}`}><SendIcon size={18} aria-hidden="true" /><span>Email me</span></a>
        </div>
        <ul className="pf-profiles" aria-label="Find me on">
          {PROFILES.map((p) => (
            <li key={p.label}><a href={p.href} target="_blank" rel="noopener noreferrer">{p.label}<ExternalIcon size={14} aria-hidden="true" /></a></li>
          ))}
        </ul>
        {config.features.ask && <AskMe />}
        </div>
        <figure className="pf-photo">
          {PHOTO ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`${base}/${PHOTO}`} alt="Sandeep Miriyala" width={360} height={360} />
          ) : (
            <Logo size={360} label="Sandeep Miriyala" />
          )}
        </figure>
        </div>
        <dl className="pf-facts">
          {FACTS.map((f) => (
            <div key={f.term}><dt>{f.term}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
      </section>

      <section className="wrap pf-section" id="specialisms" aria-labelledby="spec-title">
        <h2 id="spec-title">What I specialise in</h2>
        <div className="pf-spec">
          <figure className="pf-map" aria-labelledby="map-cap">
            <figcaption id="map-cap">How it fits together</figcaption>
            <ol className="pf-map-flow">
              {STACK.slice(0, 3).map((s) => (
                <li key={s.id} className={`pf-node pf-node-${s.id}`}>
                  <s.icon size={22} aria-hidden="true" />
                  <span><strong>{s.name}</strong><small>{s.detail}</small></span>
                </li>
              ))}
            </ol>
            <div className="pf-node pf-node-ai">
              <BrainIcon size={22} aria-hidden="true" />
              <span><strong>{STACK[3].name}</strong><small>{STACK[3].detail}</small></span>
            </div>
            <p className="pf-map-note"><AccessibilityIcon size={16} aria-hidden="true" />Accessible to WCAG 2.2 from the first screen to the last API error message.</p>
          </figure>
          <ul className="pf-do">
            {SPECIALISMS.map((w) => (
              <li key={w.title}>
                <span className="pf-ico"><w.icon size={22} aria-hidden="true" /></span>
                <div><h3>{w.title}</h3><p>{w.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap pf-section" id="work" aria-labelledby="work-title">
        <h2 id="work-title">Selected work</h2>
        <p className="pf-intro">Personal open-source projects, built in my own time.</p>

        <article className="pf-feature" aria-labelledby="yk-title">
          <div className="pf-feature-main">
            <div className="pf-feature-head">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${base}/icons/yuktai-mark.svg`} alt="" width={52} height={52} />
              <div>
                <h3 id="yk-title">YuktAI</h3>
                <p>An accessibility toolkit for Next.js, React and plain HTML</p>
              </div>
            </div>
            <p>
              Open-source tools for building web apps everyone can use: a WCAG 2.2 accessibility engine and panel, an
              &quot;Ask this page&quot; assistant that runs on the visitor&apos;s device, 80+ UI components, 163 icons and
              a Rust/WebAssembly data grid that sorts 1 million rows in under a second.
            </p>
            <p><strong>This site is built with YuktAI.</strong> The accessibility button and the assistant above are YuktAI.</p>
            <div className="btn-row">
              <a className="btn primary on-dark" href="https://sandeep-miriyala.github.io/yuktai/" target="_blank" rel="noopener noreferrer"><span>Docs and live demos</span><ExternalIcon size={16} aria-hidden="true" /></a>
              <a className="btn ghost" href="https://github.com/sandeep-miriyala/yuktai" target="_blank" rel="noopener noreferrer"><CodeIcon size={18} aria-hidden="true" /><span>Source code</span></a>
            </div>
          </div>
          <ul className="pf-pkgs" aria-label="YuktAI packages">
            {PACKAGES.map((p) => (
              <li key={p.name}>
                <a href={`https://www.npmjs.com/package/${p.name}`} target="_blank" rel="noopener noreferrer">{p.name}</a>
                <span>{p.text}</span>
                <code>{p.cmd}</code>
              </li>
            ))}
          </ul>
        </article>

        <article className="pf-project" aria-labelledby="jf-title">
          <span className="pf-ico"><SearchIcon size={22} aria-hidden="true" /></span>
          <div>
            <h3 id="jf-title">AI Job Finder</h3>
            <p>
              An AI agent that searches job sites 4 times a day, scores each role against my skills with an LLM, shows
              skill gaps, drafts a cover letter and tracks applications in an installable dashboard.
            </p>
            <p className="pf-tags">Rust, Groq LLMs, GitHub Actions, Progressive Web App</p>
            <div className="pf-links">
              <a href="https://sandeep-miriyala.github.io/job-finder/" target="_blank" rel="noopener noreferrer">Live dashboard <ExternalIcon size={15} aria-hidden="true" /></a>
              <a href="https://github.com/sandeep-miriyala/job-finder" target="_blank" rel="noopener noreferrer">Source code <ExternalIcon size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </article>
      </section>

      <section className="wrap pf-section" id="writing" aria-labelledby="writing-title">
        <div className="pf-head">
          <h2 id="writing-title">Writing</h2>
          <a className="pf-more" href={MEDIUM_PROFILE} target="_blank" rel="noopener noreferrer">All stories on Medium<ExternalIcon size={15} aria-hidden="true" /></a>
        </div>
        <p className="pf-intro">{STORY_COUNT} stories on .NET, Python, accessibility and AI, published on Medium and in CodeToDeploy and AI in Plain English.</p>
        <div className="pf-writing">
          {WRITING.map((g) => {
            const Icon = GROUP_ICON[g.id] || PenIcon;
            const List = g.series ? "ol" : "ul";
            return (
              <section key={g.id} className={`pf-group${g.series ? " pf-series" : ""}`} aria-labelledby={`wg-${g.id}`}>
                <h3 id={`wg-${g.id}`}><Icon size={20} aria-hidden="true" />{g.title}</h3>
                <List>
                  {g.stories.map((st) => (
                    <li key={st.url}>
                      <a href={st.url} target="_blank" rel="noopener noreferrer">{st.title}</a>
                      <span className="pf-meta">{st.where}, <time dateTime={st.date}>{fmtDate(st.date)}</time>, {st.mins} min read</span>
                    </li>
                  ))}
                </List>
              </section>
            );
          })}
        </div>
      </section>

      <section className="wrap pf-section" id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">Skills</h2>
        <div className="pf-skills">
          {SKILLS.map((s) => (
            <div key={s.title}>
              <h3><s.icon size={20} aria-hidden="true" />{s.title}</h3>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pf-section" id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Questions recruiters ask</h2>
        <p className="pf-intro">The assistant uses these answers too. Ask it anything with the <ChatIcon size={16} aria-hidden="true" /> button.</p>
        <dl className="pf-faq">
          {FAQ.map((f) => (
            <div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>
          ))}
        </dl>
      </section>

      <section className="wrap pf-section pf-book" id="book" aria-labelledby="book-title">
        <h2 id="book-title">Book a 30-minute call</h2>
        <p>Pick a time that suits you to talk about a role, a project or your .NET, Next.js, AI or accessibility questions.</p>
        <BookCall booking={booking} email={email} />
      </section>

      <section className="wrap pf-section pf-contact" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Let&apos;s talk</h2>
        <div className="pf-contact-grid">
          <ContactForm email={email} />
          <aside className="pf-direct" aria-label="Other ways to reach me">
            <p>I&apos;m looking for .NET architecture and Technical Lead roles. You can also email me directly.</p>
            <p className="pf-email"><a href={`mailto:${email}`}>{email}</a></p>
            <div className="btn-row">
              <CopyEmail email={email} />
              <a className="btn" href="#book"><CalendarIcon size={18} aria-hidden="true" /><span>Book a call</span></a>
            </div>
            <ul className="pf-profiles">
              {PROFILES.map((p) => (
                <li key={p.label}><a href={p.href} target="_blank" rel="noopener noreferrer">{p.label}<ExternalIcon size={14} aria-hidden="true" /></a></li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
