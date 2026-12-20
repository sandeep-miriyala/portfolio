"use client";

import { useState } from "react";
import { CopyIcon, CheckIcon } from "@yuktishaalaa/yuktai/icons";

// Real, published packages — same list as the earlier static site. Not placeholders.
const PKGS = [
  { name: "@yuktishaalaa/yuktai", registry: "npm", cmd: "npm i @yuktishaalaa/yuktai", desc: "Core toolkit: Rust/WASM data grid (1M rows in under a second), WCAG copilot, page tools, 163 icons and 80+ UI components." },
  { name: "@yuktishaalaa/assistant", registry: "npm", cmd: "npm i @yuktishaalaa/assistant", desc: "Drop-in accessibility widget and \u201cAsk this page\u201d AI assistant for any website." },
  { name: "@yuktishaalaa/a11y", registry: "npm", cmd: "npm i @yuktishaalaa/a11y", desc: "Standalone WCAG 2.2 engine: contrast, dyslexia font, colour-blind filters and an automated audit." },
  { name: "@yuktishaalaa/ask-page", registry: "npm", cmd: "npm i @yuktishaalaa/ask-page", desc: "Local-first \u201cAsk this page\u201d side panel, powered by on-device browser AI." },
  { name: "create-yuktai", registry: "npm", cmd: "npm create yuktai@latest", desc: "Creates a new accessible Next.js + Rust + Python app in one command." },
  { name: "yuktai", registry: "npm", cmd: "npx yuktai init", desc: "Developer CLI: run dev servers, test browser agents and scaffold pages and APIs." },
  { name: "@yuktishaalaa/shubhalekha", registry: "npm", cmd: "npm i @yuktishaalaa/shubhalekha", desc: "Digital invitation pages for 15 Indian celebrations in 22 Indian languages." },
  { name: "yuktai[setu]", registry: "PyPI", cmd: 'pip install "yuktai[setu]"', desc: "Offline, zero-server Setu bridge for Django, Flask, FastAPI and Streamlit." },
  { name: "yuktai", registry: "crates.io", cmd: "cargo add yuktai", desc: "Core Rust engines for Telugu-aware search and collation, and the 10-lakh (1M) row grid." },
] as const;

const REGISTRIES = ["All", "npm", "PyPI", "crates.io"] as const;

export default function YuktaiPackages() {
  const [filter, setFilter] = useState<(typeof REGISTRIES)[number]>("All");
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(cmd: string) {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(cmd);
      setTimeout(() => setCopied((c) => (c === cmd ? null : c)), 1800);
    } catch {
      // clipboard API can be unavailable (insecure context, permission denied) — fail quietly
    }
  }

  const visible = filter === "All" ? PKGS : PKGS.filter((p) => p.registry === filter);

  return (
    <div className="pf-pkgs">
      <div className="pf-pkg-filters" role="group" aria-label="Filter by registry">
        {REGISTRIES.map((r) => {
          const count = r === "All" ? PKGS.length : PKGS.filter((p) => p.registry === r).length;
          return (
            <button key={r} type="button" aria-pressed={filter === r} onClick={() => setFilter(r)}>
              {r} ({count})
            </button>
          );
        })}
      </div>
      <ul className="pf-pkg-list">
        {visible.map((p, i) => (
          <li key={`${p.name}-${p.registry}-${i}`}>
            <div className="pf-pkg-name">{p.name}<span className="pf-pkg-reg">{p.registry}</span></div>
            <p className="pf-pkg-desc">{p.desc}</p>
            <button type="button" className={`pf-pkg-cmd${copied === p.cmd ? " done" : ""}`} onClick={() => copy(p.cmd)} aria-label={`Copy install command: ${p.cmd}`}>
              <code>{p.cmd}</code>
              {copied === p.cmd ? <CheckIcon size={16} aria-hidden="true" /> : <CopyIcon size={16} aria-hidden="true" />}
            </button>
          </li>
        ))}
      </ul>
      <p className="sr-only" aria-live="polite">{copied ? `Copied: ${copied}` : ""}</p>
    </div>
  );
}
