// Shared date formatter: "YYYY-MM-DD" -> "28 Sept 2026" (UTC, so it reads the same for every visitor).
export const fmtDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
