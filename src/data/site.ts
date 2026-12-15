// Menu (with the Agentic AI submenu), guides and links. Items with a `feature` only show when it is on in yuktai.config.ts.
import config from "@config";

// `key` is the word in src/data/uiText.ts, so the menu follows the visitor's language.
type Feature = keyof typeof config.features;
export type NavLink = { href: string; label: string; key: string; feature?: Feature; hint?: string };
export type NavGroup = { label: string; key: string; feature?: Feature; children: NavLink[] };
export type NavItem = NavLink | NavGroup;
export const isGroup = (n: NavItem): n is NavGroup => "children" in n;

// Sections of the one-page portfolio. `key` is the word in src/data/uiText.ts.
const ALL: NavItem[] = [
  { href: "/#specialisms", label: "Specialisms", key: "specialisms" },
  { href: "/#work", label: "Work", key: "work" },
  { href: "/#writing", label: "Writing", key: "writing" },
  { href: "/#book", label: "Book a call", key: "book" },
  { href: "/#contact", label: "Contact", key: "contact" },
];

const on = (n: { feature?: Feature }) => !n.feature || Boolean(config.features[n.feature]);
export const NAV: NavItem[] = ALL.filter(on);

export const LINKS = {
  yuktai: "https://www.npmjs.com/package/@yuktishaalaa/yuktai",
  askPage: "https://www.npmjs.com/package/@yuktishaalaa/ask-page",
  docs: "https://yuktaidocs.netlify.app",
};
