"use client";

import { useState } from "react";
import { CopyIcon, CheckIcon } from "@yuktishaalaa/yuktai/icons";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the email is still visible to select */
    }
  }
  return (
    <button type="button" className="btn" onClick={copy}>
      {copied ? <CheckIcon size={18} aria-hidden="true" /> : <CopyIcon size={18} aria-hidden="true" />}
      <span>{copied ? "Email copied" : "Copy email"}</span>
      <span className="sr-only" aria-live="polite">{copied ? `Copied ${email}` : ""}</span>
    </button>
  );
}
