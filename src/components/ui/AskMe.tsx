"use client";

import { useState, type FormEvent } from "react";
import { ChatIcon, ArrowRightIcon } from "@yuktishaalaa/yuktai/icons";
import { ask } from "@/components/yuktai/ask";

// "Ask about my work": sends the question to the YuktAI Ask this page panel.
// Answers come from this page, on the visitor's device, at any time of day. Nothing is sent anywhere.
const SUGGESTIONS = [
  "How many years of .NET experience?",
  "Is he open to new roles?",
  "What accessibility work has he done?",
  "How can I contact him?",
];

export default function AskMe() {
  const [q, setQ] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    ask(q);
    setQ("");
  }
  return (
    <div className="askme no-ask">
      <form className="hero-ask" role="search" aria-label="Ask about my work" onSubmit={submit}>
        <ChatIcon size={22} aria-hidden="true" />
        <label htmlFor="ask-q" className="sr-only">Ask a question about my work</label>
        <input id="ask-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask about my experience, skills or availability" autoComplete="off" enterKeyHint="send" />
        <button className="btn primary" type="submit"><span>Ask</span><ArrowRightIcon size={18} aria-hidden="true" /></button>
      </form>
      <ul className="suggest" aria-label="Suggested questions">
        {SUGGESTIONS.map((s) => (
          <li key={s}><button type="button" onClick={() => ask(s)}>{s}</button></li>
        ))}
      </ul>
      <p className="ask-note">My assistant answers from this page, any time of day. It runs in your browser, so nothing you type is sent anywhere.</p>
    </div>
  );
}
