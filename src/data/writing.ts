// My Medium stories shown on the site, grouped by topic. All stories: https://medium.com/@SMiriyala
// To add one: copy its link without the "?source=…" part, and add it to a group below.

export type Story = { title: string; url: string; where: string; date: string; mins: number };
export type StoryGroup = { id: string; title: string; series?: boolean; stories: Story[] };

const CTD = "CodeToDeploy";
const MED = "Medium";

export const MEDIUM_PROFILE = "https://medium.com/@SMiriyala";

export const WRITING: StoryGroup[] = [
  {
    id: "dotnet",
    title: ".NET, data and architecture",
    stories: [
      { title: "SQLAlchemy vs EF Core: A Practical Comparison for .NET Architects", url: "https://medium.com/codetodeploy/sqlalchemy-vs-ef-core-a-practical-comparison-for-net-architects-a4c48eccc638", where: CTD, date: "2026-09-28", mins: 7 },
      { title: "Audit logging was a compliance risk hiding inside our architecture", url: "https://medium.com/@SMiriyala/audit-logging-was-a-compliance-risk-hiding-inside-our-architecture-3032b33f9334", where: MED, date: "2026-03-23", mins: 1 },
    ],
  },
  {
    id: "python",
    title: "Python learning series for .NET developers",
    series: true,
    stories: [
      { title: "Understanding OOP in Python for C# Developers", url: "https://medium.com/codetodeploy/python-learning-series-day-1-understanding-oop-in-python-for-c-developers-300b7a5d2777", where: CTD, date: "2026-06-16", mins: 3 },
      { title: "Environment, File I/O, and JSON for .NET Developers", url: "https://medium.com/codetodeploy/python-learning-series-day-2-environment-file-i-o-and-json-for-net-developers-da17f3544692", where: CTD, date: "2026-06-16", mins: 3 },
      { title: "From ASP.NET Core to FastAPI: Building My First Python APIs", url: "https://medium.com/codetodeploy/python-learning-series-day-3-from-asp-net-core-to-fastapi-building-my-first-python-apis-19b9965250de", where: CTD, date: "2026-06-17", mins: 5 },
      { title: "Building My First FastAPI + SQL Server API Using Layered Architecture", url: "https://medium.com/codetodeploy/python-learning-series-day-4-building-my-first-fastapi-sql-server-api-using-layered-architecture-49c4968e4d86", where: CTD, date: "2026-06-18", mins: 4 },
    ],
  },
  {
    id: "a11y",
    title: "Accessibility",
    stories: [
      { title: "What Happens When You Design a Data Grid Around the User Who Gets Ignored First", url: "https://medium.com/codetodeploy/what-happens-when-you-design-a-data-grid-around-the-user-who-gets-ignored-first-5685c6b466ce", where: CTD, date: "2026-07-08", mins: 6 },
      { title: "How to Add Accessibility to Your Next.js App in 4 Steps", url: "https://medium.com/@SMiriyala/i-built-a-runtime-accessibility-plugin-with-genai-1-276-developers-are-already-using-it-d51b8c3041eb", where: MED, date: "2026-04-21", mins: 2 },
      { title: "ADA and WCAG are not the same", url: "https://medium.com/@SMiriyala/ada-and-wcag-are-not-the-same-bc891e4756fe", where: MED, date: "2026-03-12", mins: 1 },
    ],
  },
  {
    id: "ai",
    title: "AI and RAG",
    stories: [
      { title: "Bringing On-Device RAG to the Web: A New Era of Private AI with YuktAI", url: "https://medium.com/codetodeploy/bringing-on-device-rag-to-the-web-a-new-era-of-private-ai-with-yuktai-537355afa871", where: CTD, date: "2026-05-05", mins: 3 },
      { title: "How I Enabled Chrome Built-in AI for Web Accessibility in YuktAI", url: "https://medium.com/ai-in-plain-english/how-i-enabled-chrome-built-in-ai-for-web-accessibility-in-yuktai-6a37cd2f7ed0", where: "AI in Plain English", date: "2026-04-26", mins: 4 },
    ],
  },
  {
    id: "lead",
    title: "Open source and leadership",
    stories: [
      { title: "How to Ship Your First npm Package", url: "https://medium.com/codetodeploy/how-to-ship-your-first-npm-package-9dbc25f7cc4e", where: CTD, date: "2026-06-12", mins: 5 },
      { title: "One habit that improves every engineering team", url: "https://medium.com/@SMiriyala/one-habit-that-improves-every-engineering-team-0b6b9bc1db50", where: MED, date: "2026-03-10", mins: 1 },
    ],
  },
];

export const STORY_COUNT = WRITING.reduce((n, g) => n + g.stories.length, 0);
