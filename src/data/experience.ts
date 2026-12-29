// Career history. Only real, confirmed entries belong here — never invent an employer name,
// title or date range. Add earlier roles (within the "13+ years in enterprise software" stated
// sitewide) as they're supplied; until then this lists only what's already published elsewhere
// on the site (the Technical Lead role and its start year).
export type ExperienceEntry = {
  role: string;
  period: string;
  detail: string;
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: "Technical Lead",
    period: "2021 – present",
    detail:
      "Leading engineering teams across .NET Core, Next.js and SQL Server, delivering with Azure DevOps and GitHub Actions, across banking, healthcare, telecom, insurance and shipping. Added RAG and LangChain to enterprise apps; certified in Generative AI by IIT Patna (2026).",
  },
];

// Years not yet itemised above, inside the 13+ years stated on the site overall.
export const EARLIER_YEARS_NOTE =
  "Earlier roles, within 13+ years total in enterprise software, aren't itemised yet.";
