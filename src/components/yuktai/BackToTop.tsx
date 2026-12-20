"use client";

import { useEffect, useState } from "react";
import { ArrowUpIcon } from "@yuktishaalaa/yuktai/icons";
import { getMotion, useUiText } from "@yuktishaalaa/yuktai/experience";

/** "Back to top": bottom right, appears after you scroll down. Moves focus to the top too. */
export default function BackToTop() {
  const [show, setShow] = useState(false);
  const { t, lang } = useUiText();

  useEffect(() => {
    let frame = 0;
    const check = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setShow(window.scrollY > 600));
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", check);
    };
  }, []);

  if (!show) return null;
  return (
    <a
      href="#top"
      className="to-top"
      lang={lang}
      aria-label={t("backToTop")}
      title={t("backToTop")}
      onClick={(e) => {
        // Real href="#top" so the link works even without JS (or if this handler ever throws).
        // With JS, we take over for a smooth scroll and move focus to the top for keyboard/screen-reader users.
        e.preventDefault();
        const still = getMotion() === "off"; // the visitor's animation choice
        window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
    >
      <ArrowUpIcon size={22} aria-hidden="true" />
    </a>
  );
}
