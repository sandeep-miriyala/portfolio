"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

// next/dynamic's `ssr: false` can only be called from a Client Component, so this thin wrapper
// exists purely so the server-rendered layout.tsx can still drop the scene in with a normal
// import. The canvas never touches the server-rendered HTML and only mounts after hydration.
const SiteScene = dynamic(() => import("./SiteScene"), { ssr: false });

const QUERY = "(prefers-reduced-motion: reduce)";
function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const getSnapshot = () => !window.matchMedia(QUERY).matches;
const getServerSnapshot = () => false; // never render (or fetch) the canvas during SSR

export default function SiteSceneLoader() {
  // useSyncExternalStore (rather than an effect + setState) is the correct way to read a
  // browser API like matchMedia: React (and so Next's dynamic import) never fetches the
  // three.js chunk at all for a reduced-motion visitor, and if the OS setting changes mid-session
  // this re-renders and mounts/unmounts the canvas live — not just a one-time snapshot at load.
  const allowMotion = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return allowMotion ? <SiteScene /> : null;
}
