import type { ComponentType } from "react";
import { SearchIcon, AbcIcon, DocumentScannerIcon, MusicIcon, StorageIcon } from "@yuktishaalaa/yuktai/icons";

export type IconComponent = ComponentType<{ size?: number; "aria-hidden"?: boolean | "true" | "false" }>;

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  icon: IconComponent;
  /** One-line summary, used on the home-page card. */
  summary: string;
  /** Fuller write-up, used on the project's own page. */
  description: string;
  tags?: string;
  links: ProjectLink[];
};

// Real project data only — the same facts already published on the home page and (for AIHACK,
// Padyalavala, XERJ) on the live site. Nothing here is invented.
export const PROJECTS: Project[] = [
  {
    slug: "ai-job-finder",
    name: "AI Job Finder",
    icon: SearchIcon,
    summary:
      "An AI agent that searches job sites 4 times a day, scores each role against my skills, drafts a cover letter and tracks applications.",
    description:
      "An AI agent that searches job sites 4 times a day, scores each role against my skills with an LLM, shows skill gaps, drafts a cover letter and tracks applications in an installable dashboard.",
    tags: "Rust, Groq LLMs, GitHub Actions, Progressive Web App",
    links: [
      { label: "Live dashboard", href: "https://sandeep-miriyala.github.io/job-finder/" },
      { label: "Source code", href: "https://github.com/sandeep-miriyala/job-finder" },
    ],
  },
  {
    slug: "akshara-tantra",
    name: "AksharaTantra",
    icon: AbcIcon,
    summary: "A platform for Indian-language computing: script utilities, spelling and orthography tools.",
    description:
      "A platform for Indian-language computing: script utilities, spelling and orthography tools, and accessible digital tools that make Indic scripts work properly on the web.",
    tags: "Indic scripts, orthography and accessibility",
    links: [{ label: "Visit AksharaTantra", href: "https://aksharatantra.miriyala.in/" }],
  },
  {
    slug: "aihack",
    name: "AIHACK",
    icon: DocumentScannerIcon,
    summary: "Free in-browser AI tools for Indian languages: OCR, speech and document analysis.",
    description:
      "Free, in-browser AI tools for Indian languages: OCR across 34+ languages, handwriting reading, text-to-speech and scanned-PDF analysis — built on the YuktAI toolkit, running entirely client-side.",
    tags: "OCR, speech, Indian languages",
    links: [{ label: "Source", href: "https://github.com/sandeep-miriyala/AIHACK" }],
  },
  {
    slug: "padyalavala",
    name: "Padyalavala",
    icon: MusicIcon,
    summary: "Telugu poetry app with Rust-powered search, an AI assistant and audio playback.",
    description: "A Telugu poetry app with Rust-powered search, an AI assistant and audio playback.",
    tags: "Rust, Telugu, poetry",
    links: [{ label: "Source", href: "https://github.com/sandeep-miriyala/yuktai" }],
  },
  {
    slug: "xerj-corpus-hub",
    name: "XERJ Corpus Hub",
    icon: StorageIcon,
    summary: "Open dataset contributions for Telugu and Indian-language NLP.",
    description: "Open, contributor-built dataset for Telugu and Indian-language NLP research.",
    tags: "Open data, Telugu, NLP",
    links: [{ label: "Contributor profile", href: "https://hub.xerj.org/contributors/sandeepmiriyala03" }],
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
