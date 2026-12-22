"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChatIcon, GlobeIcon, MenuIcon, CloseIcon } from "@yuktishaalaa/yuktai/icons";
import { YuktaiPreferences, useUiText } from "@yuktishaalaa/yuktai/experience";
import config from "@config";
import { NAV, isGroup } from "@/data/site";
import { APP_TEXT } from "@/data/uiText";
import { ask } from "./ask";
import InstallButton from "./InstallButton";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import LookPicker from "./LookPicker";
import NavMenu from "./NavMenu";

export default function Header() {
  const path = usePathname();
  const { t, lang } = useUiText(APP_TEXT);
  const here = (href: string) => {
    const page = href.split("#")[0];
    return page === "/" ? path === "/" : path.startsWith(page);
  };

  // Mobile menu: below the "topnav fits on one line" breakpoint this becomes a dropdown panel
  // toggled by a hamburger button, instead of the links staying visible as a cramped, clipped,
  // horizontally-scrolling row (nothing told a visitor there was more to scroll to).
  const [navOpen, setNavOpen] = useState(false);
  const panelId = "topnav-panel";
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!navOpen) return;
    const close = () => setNavOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (close(), toggle.current?.focus());
    const onClick = (e: MouseEvent) => {
      if (!nav.current?.contains(e.target as Node) && !toggle.current?.contains(e.target as Node)) close();
    };
    window.addEventListener("resize", close);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("resize", close);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [navOpen]);

  return (
    <header className="topbar" data-lang={lang}>
      <div className="topbar-in">
        <Link className="brand" href="/">
          <Logo />
          <span>{config.title}</span>
        </Link>
        <nav ref={nav} id={panelId} className="topnav" data-open={navOpen || undefined} aria-label="Main" lang={lang}>
          {NAV.map((n) =>
            isGroup(n) ? (
              <NavMenu key={n.key} group={n} t={t} current={here} />
            ) : (
              <Link key={n.href} href={n.href} aria-current={!n.href.includes("#") && here(n.href) ? "page" : undefined} onClick={() => setNavOpen(false)}>{t(n.key)}</Link>
            ),
          )}
        </nav>
        <button
          ref={toggle}
          type="button"
          className="nav-toggle"
          aria-expanded={navOpen}
          aria-controls={panelId}
          aria-label={navOpen ? "Close menu" : "Open menu"}
          onClick={() => setNavOpen((o) => !o)}
        >
          {navOpen ? <CloseIcon size={22} aria-hidden="true" /> : <MenuIcon size={22} aria-hidden="true" />}
        </button>
        <div className="tools" lang={lang}>
          {config.features.pwa && <InstallButton />}
          {config.features.ask && (
            <button type="button" className="ask-btn" onClick={() => ask()} aria-keyshortcuts="Control+K" aria-label={t("askThisPage")}>
              <ChatIcon size={18} aria-hidden="true" />
              <span className="ask-text">{t("askThisPage")}</span>
              <kbd className="kbd" aria-hidden="true">Ctrl K</kbd>
            </button>
          )}
          {config.theme.picker && <LookPicker />}
          {/* 🌐 site language (English + 6 Indian languages) and animations: the visitor decides */}
          {config.features.preferences && <YuktaiPreferences icon={<GlobeIcon size={18} aria-hidden="true" />} text={APP_TEXT} />}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
