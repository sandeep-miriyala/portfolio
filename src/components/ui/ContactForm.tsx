"use client";

import { useState, type FormEvent } from "react";
import { SendIcon, CheckIcon } from "@yuktishaalaa/yuktai/icons";

const TOPICS = ["A job opportunity", "A project or consulting", "A question about YuktAI", "Something else"];
type Errors = Partial<Record<"name" | "email" | "message" | "meetingAt" | "form", string>>;

export default function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const body = Object.fromEntries(f.entries()) as Record<string, string>;
    body.timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

    const local: Errors = {};
    if ((body.name || "").trim().length < 2) local.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(body.email || "")) local.email = "Enter an email address like name@example.com.";
    if ((body.message || "").trim().length < 10) local.message = "Write a message of at least 10 characters.";
    if (Object.keys(local).length) {
      setErrors(local);
      (form.querySelector(`[name="${Object.keys(local)[0]}"]`) as HTMLElement | null)?.focus();
      return;
    }

    setStatus("sending"); setErrors({});
    try {
      const r = await fetch("/api/contact/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) {
        setErrors({ ...(d.fields || {}), form: d.error || "Your message couldn't be sent." });
        setStatus("idle");
        return;
      }
      setStatus("sent");
      form.reset();
    } catch {
      setErrors({ form: "You seem to be offline. Check your connection and try again." });
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div className="pf-sent" role="status">
        <CheckIcon size={22} aria-hidden="true" />
        <div><strong>Message sent. Thank you!</strong><p>I&apos;ll reply to your email.</p></div>
      </div>
    );
  }

  const err = (k: keyof Errors) => (errors[k] ? <p className="pf-err" id={`${k}-err`}>{errors[k]}</p> : null);
  const desc = (k: keyof Errors, hint?: string) => [errors[k] ? `${k}-err` : "", hint || ""].filter(Boolean).join(" ") || undefined;

  return (
    <form className="pf-form" onSubmit={submit} noValidate aria-labelledby="form-title">
      <h3 id="form-title">Send me a message</h3>
      {errors.form && <p className="pf-err pf-err-form" role="alert">{errors.form} You can also email <a href={`mailto:${email}`}>{email}</a>.</p>}
      <div className="pf-row">
        <div className="pf-field">
          <label htmlFor="cf-name">Your name</label>
          <input id="cf-name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={desc("name")} />
          {err("name")}
        </div>
        <div className="pf-field">
          <label htmlFor="cf-email">Your email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={desc("email")} />
          {err("email")}
        </div>
      </div>
      <div className="pf-row">
        <div className="pf-field">
          <label htmlFor="cf-company">Company <span>(optional)</span></label>
          <input id="cf-company" name="company" autoComplete="organization" />
        </div>
        <div className="pf-field">
          <label htmlFor="cf-topic">What&apos;s it about?</label>
          <select id="cf-topic" name="topic" defaultValue={TOPICS[0]}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
        </div>
      </div>
      <div className="pf-field">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" rows={5} required maxLength={4000} aria-invalid={!!errors.message} aria-describedby={desc("message")} />
        {err("message")}
      </div>
      <div className="pf-field">
        <label htmlFor="cf-when">Suggest a time for a 30-minute call <span>(optional)</span></label>
        <input id="cf-when" name="meetingAt" type="datetime-local" aria-invalid={!!errors.meetingAt} aria-describedby={desc("meetingAt", "cf-when-hint")} />
        <p className="pf-hint" id="cf-when-hint">In your own time zone. I&apos;ll confirm by email.</p>
        {err("meetingAt")}
      </div>
      {/* Hidden from people; bots fill it in */}
      <div className="pf-hp" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn primary" type="submit" disabled={status === "sending"}>
        <SendIcon size={18} aria-hidden="true" /><span>{status === "sending" ? "Sending…" : "Send message"}</span>
      </button>
      <p className="pf-hint">Your message goes only to me. I don&apos;t share it or add you to any list.</p>
    </form>
  );
}
