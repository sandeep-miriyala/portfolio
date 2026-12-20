"use client";

import { useEffect, useState } from "react";

type YearStat = { year: number; commits: number };
type Stats = {
  totalCommits: number;
  totalContributions?: number;
  since?: number;
  updated?: string;
  years: YearStat[];
};

// Real figures carried over from the earlier static site, used as the initial render and as
// the fallback if the live fetch below fails or is slow — never a placeholder/invented number.
const FALLBACK: Stats = {
  totalCommits: 1685,
  totalContributions: 1713,
  since: 2013,
  updated: "14 December 2026",
  years: [
    { year: 2026, commits: 985 },
    { year: 2025, commits: 698 },
    { year: 2017, commits: 0 },
    { year: 2014, commits: 2 },
    { year: 2013, commits: 0 },
  ],
};

const nf = new Intl.NumberFormat("en-IN");

export default function GitHubActivity() {
  const [stats, setStats] = useState<Stats>(FALLBACK);

  useEffect(() => {
    let cancelled = false;
    fetch("https://raw.githubusercontent.com/sandeep-miriyala/sandeep-miriyala/main/stats.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data: Stats) => {
        if (!cancelled && data && Array.isArray(data.years)) setStats(data);
      })
      .catch(() => {
        // Keep the fallback figures — the daily stats workflow may not have run yet, or this
        // visitor's network can't reach GitHub right now. Either way, show real numbers, not nothing.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const years = [...stats.years].sort((a, b) => b.year - a.year);
  const max = Math.max(1, ...years.map((y) => y.commits));

  return (
    <div className="pf-activity">
      <div className="pf-activity-total">
        <p className="pf-activity-num">{nf.format(stats.totalCommits)}</p>
        <p className="pf-activity-note">
          commits{stats.totalContributions ? ` and ${nf.format(stats.totalContributions)} contributions` : ""}
          {stats.since ? ` since ${stats.since}` : ""}
          {stats.updated ? `. Last updated ${stats.updated}.` : "."}
        </p>
      </div>
      <ul className="pf-activity-bars" aria-label="Commits per year">
        {years.map((y) => (
          <li key={y.year}>
            <span className="pf-activity-yr">{y.year}</span>
            <span className="pf-activity-track" aria-hidden="true">
              <span className="pf-activity-fill" style={{ width: `${Math.max(1.5, (y.commits / max) * 100)}%` }} />
            </span>
            <span className="pf-activity-n">{nf.format(y.commits)} commits</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
