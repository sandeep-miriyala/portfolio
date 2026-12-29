import Link from "next/link";
import config from "@config";
import AskMe from "@/components/ui/AskMe";
import CopyEmail from "@/components/ui/CopyEmail";
import BookCall from "@/components/ui/BookCall";
import ContactForm from "@/components/ui/ContactForm";
import GitHubProjects from "@/components/ui/GitHubProjects";
import MediumPosts from "@/components/ui/MediumPosts";
import YuktaiPackages from "@/components/ui/YuktaiPackages";
import GitHubActivity from "@/components/ui/GitHubActivity";
import Logo, { SM_PATH } from "@/components/yuktai/Logo";
import { GitHubIcon, LinkedInIcon, MediumIcon, XIcon, StarIcon, PullSharkIcon } from "@/components/yuktai/BrandIcons";
import { LINKS } from "@/data/site";
import { EXPERIENCE, EARLIER_YEARS_NOTE } from "@/data/experience";
import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  AccessibilityIcon, CodeIcon, UsersIcon, ExternalIcon,
  SearchIcon, ShieldCheckIcon, LayoutIcon, StorageIcon, IntegrationIcon, BrainIcon, ApiIcon,
  DocumentScannerIcon, MusicIcon, AbcIcon,
} from "@yuktishaalaa/yuktai/icons";

// There's no sitewide footer — every link lives in the page itself, in the Contact section below.
const { email, booking } = config.contact;

// Your photo: put a square image at public/photo.jpg (or .webp / .png). Until then the "SM" logo shows.
const PHOTO = ["photo.webp", "photo.jpg", "photo.png"].find((f) => existsSync(join(process.cwd(), "public", f)));

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// One place for the facts used across the page (and read by the assistant)
const YEARS = "13+";

const FACTS = [
  { term: "Experience", value: `${YEARS} years in enterprise software` },
  { term: "Leading teams", value: "Technical Lead since 2021" },
  { term: "Domains", value: "Banking, healthcare, telecom, insurance, shipping" },
  { term: "Certified", value: "Generative AI, IIT Patna (2026)" },
  { term: "Open source", value: "9 YuktAI packages on npm, PyPI and crates.io" },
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
    text: "Apps that work with keyboards, screen readers, zoom and high contrast, checked with automated audits and Playwright tests.",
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

// Real project data, carried over from the earlier static site (sandeep-miriyala.github.io) —
// not invented here. AI Job Finder stays inline above since it already had the fuller writeup.
const AKSHARATANTRA = {
  title: "AksharaTantra",
  text: "A platform for Indian-language computing: script utilities, spelling and orthography tools, and accessible digital tools that make Indic scripts work properly on the web.",
  tags: "Indic scripts, orthography and accessibility",
  href: "https://aksharatantra.miriyala.in/",
  linkLabel: "Visit AksharaTantra",
};

const MORE_PROJECTS = [
  {
    icon: DocumentScannerIcon,
    name: "AIHACK",
    what: "Free in-browser AI tools for Indian languages: OCR, speech and document analysis.",
    href: "https://github.com/sandeep-miriyala/AIHACK",
    slug: "aihack",
  },
  {
    icon: MusicIcon,
    name: "Padyalavala",
    what: "Telugu poetry app with Rust-powered search, an AI assistant and audio playback.",
    href: "https://github.com/sandeep-miriyala/yuktai",
    slug: "padyalavala",
  },
  {
    icon: StorageIcon,
    name: "XERJ Corpus Hub",
    what: "Open dataset contributions for Telugu and Indian-language NLP.",
    href: "https://hub.xerj.org/contributors/sandeepmiriyala03",
    slug: "xerj-corpus-hub",
  },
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
    a: "He builds apps to WCAG 2.2, with an accessibility engine, panel and audit checked by automated tests.",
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
        <svg className="pf-hero-mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d={SM_PATH} fill="currentColor" />
        </svg>
        <div className="pf-hero-grid">
        <div>
        <p className="pf-status"><i aria-hidden="true" />Sandeep Miriyala, Technical Lead. Open to new roles.</p>
        <h1 id="pf-title" className="pf-name">Enterprise apps that everyone can use.</h1>
        <p className="pf-lede">
          I&apos;ve spent {YEARS} years building business software. I lead teams that ship fast, accessible apps with
          .NET Core, Next.js and SQL Server, and add AI with RAG and LangChain where it helps.
        </p>
        <p className="pf-hero-cta">
          <a href="#book">Book a 30-minute call</a> or <a href={`mailto:${email}`}>email me</a> directly.
        </p>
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

      <section className="wrap pf-section" id="about" aria-labelledby="about-title">
        <h2 id="about-title">About</h2>
        <p className="pf-intro pf-about-text">
          I&apos;m a Technical Lead with {YEARS} years in enterprise software, mostly in .NET, across banking,
          healthcare, telecom, insurance and shipping. I&apos;ve led engineering teams since 2021, and I add AI — RAG
          and LangChain, served from Python FastAPI and connected to .NET apps — where it genuinely helps rather
          than as a checkbox. Accessibility isn&apos;t a separate pass: I build to WCAG 2.2 from the first screen,
          checked with automated audits and Playwright tests. Outside client work I maintain YuktAI, a set of
          open-source packages (9, across npm, PyPI and crates.io) that carry the same accessibility and
          Indian-language tooling into my own projects and this site itself.
        </p>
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
              <Link href="/projects/ai-job-finder">Project details</Link>
              <a href="https://sandeep-miriyala.github.io/job-finder/" target="_blank" rel="noopener noreferrer">Live dashboard <ExternalIcon size={15} aria-hidden="true" /></a>
              <a href="https://github.com/sandeep-miriyala/job-finder" target="_blank" rel="noopener noreferrer">Source code <ExternalIcon size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </article>

        <article className="pf-project" aria-labelledby="at-title">
          <span className="pf-ico"><AbcIcon size={22} aria-hidden="true" /></span>
          <div>
            <h3 id="at-title">{AKSHARATANTRA.title}</h3>
            <p>{AKSHARATANTRA.text}</p>
            <p className="pf-tags">{AKSHARATANTRA.tags}</p>
            <div className="pf-links">
              <Link href="/projects/akshara-tantra">Project details</Link>
              <a href={AKSHARATANTRA.href} target="_blank" rel="noopener noreferrer">{AKSHARATANTRA.linkLabel} <ExternalIcon size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </article>

        <div className="pf-more-projects">
          <h3>More projects and contributions</h3>
          <ul>
            {MORE_PROJECTS.map((p) => (
              <li key={p.name}>
                <span className="pf-ico"><p.icon size={20} aria-hidden="true" /></span>
                <span className="pf-more-name">{p.name}</span>
                <span className="pf-more-what">{p.what}</span>
                <span className="pf-more-links">
                  <Link href={`/projects/${p.slug}`}>Details</Link>
                  <a href={p.href} target="_blank" rel="noopener noreferrer">Source <ExternalIcon size={14} aria-hidden="true" /></a>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {config.features.githubProjects && <GitHubProjects />}
      </section>

      <section className="wrap pf-section" id="writing" aria-labelledby="writing-title">
        <div className="pf-head">
          <h2 id="writing-title">Blog</h2>
          <a className="pf-more" href={config.contact.medium} target="_blank" rel="noopener noreferrer">All stories on Medium<ExternalIcon size={15} aria-hidden="true" /></a>
        </div>
        <p className="pf-intro">Stories on .NET, Python, accessibility and AI, published on Medium and in CodeToDeploy and AI in Plain English — pulled live from Medium, newest first.</p>
        <MediumPosts />
      </section>

      <section className="wrap pf-section" id="packages" aria-labelledby="packages-title">
        <h2 id="packages-title">YuktAI open-source packages</h2>
        <p className="pf-intro">Nine packages across npm, PyPI and crates.io, published and maintained by me. Select an install command to copy it.</p>
        <YuktaiPackages />
      </section>

      <section className="wrap pf-section" id="activity" aria-labelledby="activity-title">
        <h2 id="activity-title">GitHub activity</h2>
        <p className="pf-intro">Updated automatically from GitHub, newest first.</p>
        <GitHubActivity />
      </section>

      <section className="wrap pf-section" id="experience" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <ol className="pf-timeline">
          {EXPERIENCE.map((e) => (
            <li key={e.role + e.period}>
              <span className="pf-ico"><UsersIcon size={20} aria-hidden="true" /></span>
              <div>
                <h3>{e.role}</h3>
                <p className="pf-timeline-period">{e.period}</p>
                <p>{e.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="pf-timeline-note">{EARLIER_YEARS_NOTE}</p>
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
            <p>I&apos;m looking for .NET architecture and Technical Lead roles. Prefer to book time instead? <a href="#book">Jump to booking</a>.</p>
            <p className="pf-email"><a href={`mailto:${email}`}>{email}</a></p>
            <div className="btn-row">
              <CopyEmail email={email} />
            </div>
            <div className="pf-connect" aria-label="Find me elsewhere">
              <a href={config.contact.github} target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub"><GitHubIcon size={18} /></a>
              <a href={config.contact.githubAchievements.pullShark.url} target="_blank" rel="noopener noreferrer" title={`GitHub achievement: ${config.contact.githubAchievements.pullShark.title}`} aria-label={`GitHub achievement: ${config.contact.githubAchievements.pullShark.title}`}><PullSharkIcon size={18} /></a>
              <a href={config.contact.githubAchievements.starstruck.url} target="_blank" rel="noopener noreferrer" title={`GitHub achievement: ${config.contact.githubAchievements.starstruck.title}`} aria-label={`GitHub achievement: ${config.contact.githubAchievements.starstruck.title}`}><StarIcon size={18} /></a>
              <a href={config.contact.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn"><LinkedInIcon size={18} /></a>
              <a href={config.contact.medium} target="_blank" rel="noopener noreferrer" title="Medium" aria-label="Medium"><MediumIcon size={18} /></a>
              <a href={config.contact.x} target="_blank" rel="noopener noreferrer" title="X" aria-label="X"><XIcon size={18} /></a>
              <a href={config.contact.xerj} target="_blank" rel="noopener noreferrer" title="XERJ Corpus Hub contributor" aria-label="XERJ Corpus Hub contributor">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://hub.xerj.org/contributors/sandeepmiriyala03/badge.svg" alt="XERJ Corpus Hub contributor" height={20} />
              </a>
              <a className="pf-connect-credit" href={LINKS.yuktai} target="_blank" rel="noopener noreferrer" title="Built with YuktAI">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${base}/icons/yuktai-mark.png`} alt="" width={18} height={18} />
                <span>Built with YuktAI</span>
              </a>
            </div>
          </aside>
        </div>
        <p className="pf-disclaimer">A personal site, built in my own time, not linked to my employer or its clients.</p>
        <p className="pf-copyright">© {new Date().getFullYear()} Sandeep Miriyala</p>
      </section>
    </>
  );
}
