"use client";

import { useState } from "react";
import { CalendarIcon, ExternalIcon, SendIcon } from "@yuktishaalaa/yuktai/icons";

// "Book a 30-minute call". The booking calendar (Calendly, Cal.com or Google Calendar)
// loads only when the visitor asks for it, so nothing from those sites loads before that.
function embedUrl(url: string) {
  try {
    const u = new URL(url);
    if (u.hostname.endsWith("calendly.com")) {
      u.searchParams.set("embed_type", "Inline");
      u.searchParams.set("hide_gdpr_banner", "1");
      if (typeof window !== "undefined") u.searchParams.set("embed_domain", window.location.host);
    }
    if (u.hostname.endsWith("cal.com")) u.searchParams.set("embed", "true");
    return u.href;
  } catch {
    return "";
  }
}

export default function BookCall({ booking, email }: { booking: string; email: string }) {
  const [open, setOpen] = useState(false);
  const mail = `mailto:${email}?subject=${encodeURIComponent("30-minute call")}&body=${encodeURIComponent(
    "Hi Sandeep,\n\nI'd like to book a 30-minute call. Times that work for me (with time zone):\n\n- \n- \n\nAbout:\n",
  )}`;

  if (!booking) {
    return (
      <div className="btn-row">
        <a className="btn primary" href={mail}><CalendarIcon size={18} aria-hidden="true" /><span>Email to book a time</span></a>
      </div>
    );
  }
  return (
    <>
      <div className="btn-row">
        {!open && (
          <button type="button" className="btn primary" onClick={() => setOpen(true)} aria-controls="booking-frame">
            <CalendarIcon size={18} aria-hidden="true" /><span>Show available times</span>
          </button>
        )}
        <a className="btn" href={booking} target="_blank" rel="noopener noreferrer"><span>Open booking page</span><ExternalIcon size={16} aria-hidden="true" /></a>
        <a className="btn" href={mail}><SendIcon size={18} aria-hidden="true" /><span>Or email me</span></a>
      </div>
      {open && (
        <div className="pf-booking" id="booking-frame">
          <iframe src={embedUrl(booking)} title="Book a 30-minute call with Sandeep Miriyala" loading="lazy" />
        </div>
      )}
    </>
  );
}
