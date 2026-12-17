// Contact form logic: node --experimental-strip-types --test tests/contact.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { validate, toUtc, calendarInvite, notificationEmail, hashIp } from "../src/lib/contact.ts";

const good = { name: "Asha Rao", email: "Asha@Example.com", company: "Acme", topic: "A job opportunity", message: "Hello Sandeep, can we talk about a .NET lead role?", meetingAt: "2026-12-18T15:30", timeZone: "Asia/Kolkata" };

test("accepts a good message and tidies it", () => {
  const r = validate(good);
  assert.equal(r.ok, true);
  assert.equal(r.data.email, "asha@example.com");
});

test("explains each field that needs fixing", () => {
  const r = validate({ name: "A", email: "not-an-email", message: "short", meetingAt: "tomorrow" });
  assert.equal(r.ok, false);
  assert.deepEqual(Object.keys(r.errors).sort(), ["email", "meetingAt", "message", "name"]);
});

test("unknown topics and odd input types are made safe", () => {
  const r = validate({ ...good, topic: "<script>", name: { $gt: "" }, company: ["x"] });
  assert.equal(r.ok, false);
  const r2 = validate({ ...good, topic: "<script>", company: ["x"] });
  assert.equal(r2.data.topic, "Something else");
  assert.equal(r2.data.company, "");
});

test("long fields are cut to size", () => {
  const r = validate({ ...good, message: "x".repeat(10000) });
  assert.equal(r.data.message.length, 4000);
});

test("suggested time is converted from the visitor's time zone", () => {
  assert.equal(toUtc("2026-12-18T15:30", "Asia/Kolkata").toISOString(), "2026-12-18T10:00:00.000Z");
  assert.equal(toUtc("2026-07-01T09:00", "America/New_York").toISOString(), "2026-07-01T13:00:00.000Z");
  assert.equal(toUtc("2026-12-18T15:30", "UTC").toISOString(), "2026-12-18T15:30:00.000Z");
});

test("calendar invite: 30 minutes, for my calendar only (no attendees)", () => {
  const ics = calendarInvite(validate(good).data, "abc123", "sandeepmiriyala03@gmail.com");
  assert.match(ics, /DTSTART:20261218T100000Z/);
  assert.match(ics, /DTEND:20261218T103000Z/);
  assert.match(ics, /ORGANIZER:mailto:sandeepmiriyala03@gmail\.com/);
  assert.doesNotMatch(ics, /ATTENDEE/);
  assert.match(ics, /SUMMARY:Call with Asha Rao \(Acme\)/);
  for (const line of ics.split("\r\n")) assert.ok(line.length <= 75, "lines folded");
});

test("email escapes HTML from visitors", () => {
  const m = notificationEmail(validate({ ...good, message: "<img src=x onerror=alert(1)> hello there" }).data);
  assert.doesNotMatch(m.html, /<img src=x/);
  assert.match(m.html, /&lt;img/);
  assert.match(m.subject, /^Portfolio: A job opportunity from Asha Rao$/);
});

test("a newline in the name can't inject extra email headers", () => {
  const r = validate({ ...good, name: "Asha\r\nBcc: evil@example.com", company: "Acme\nX-Injected: 1" });
  assert.equal(r.ok, true);
  assert.doesNotMatch(r.data.name, /[\r\n]/);
  assert.doesNotMatch(r.data.company, /[\r\n]/);
  assert.equal(r.data.name, "Asha Bcc: evil@example.com");
});

test("IP addresses are hashed, never stored", () => {
  const h = hashIp("203.0.113.9", "salt");
  assert.equal(h.length, 32);
  assert.notEqual(h, hashIp("203.0.113.10", "salt"));
  assert.doesNotMatch(h, /203/);
});
