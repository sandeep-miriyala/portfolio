// YuktAI settings for this app: one place for the name, colours and features.
// Change something here and the header, widget, manifest and pages follow.
const config = {
  name: "sandeep-miriyala",
  title: "Sandeep Miriyala",
  description: "Technical Lead with 13+ years in enterprise .NET. I build fast, accessible apps with .NET Core, Next.js, SQL Server and RAG with LangChain, to WCAG 2.2.",

  theme: {
    accent: "violet", // blue | violet | teal | orange (colours in src/styles/tokens.css)
    color: "#15162B", // browser bar and installed-app colour
    picker: false, // 🎨 lets visitors pick a colour; contrast is kept at 7:1 or more
    localFonts: false, // visitors can use fonts installed on their computer (desktop Chrome and Edge)
  },

  features: {
    accessibility: false, // ♿ button: contrast, text size, dyslexia font, reduced motion…
    ask: false, // "Ask this page" panel, Ctrl + K. Answers come from the page itself.
    pwa: false, // Install button (always shown until installed), works offline
    backToTop: true, // ↑ Back to top button, bottom right
    splash: false, // loading screen: logo and "Welcome" in 7 languages, once per tab
    preferences: false, // 🌐 button: site language (English + 6 Indian languages) and animations (Device setting / Off / Calm / Lively)
    pageTools: false, // QA report page and the 🛠 button: 15 WCAG checks, copilot, form review
    grid: false, // data grid page: 25 lakh sample rows, search, sort
    backend: false, // Python API (FastAPI) in backend/: starts with npm run dev
    icons: false, // icons guide: every YuktAI icon, copy the code
    githubProjects: true, // "More on GitHub": live repo cards pulled from the public GitHub API, refreshed every 6 hours
  },

  // Data grid: the Grid AI Assistant, voice and browser-agent tools
  grid: {
    assistant: true, // "Ask or type a command": search, sort, filter, summary, unusual values
    voice: true, // 🎤 talk to the grid
    language: "en-IN", // assistant and voice language: en-IN or any of the 22 Indian languages (te-IN, hi-IN, ta-IN…)
    webmcp: true, // let browser AI agents use 11 grid tools (Chrome with WebMCP on)
  },

  // Loading screen (features.splash): shown once per browser tab. Skip, Esc or a click end it sooner.
  splash: {
    seconds: 15, // how long it stays: the bar fills and Skip counts down
    tips: [
      "Press Ctrl + K to ask about my experience, skills or availability.",
      "The accessibility button: contrast, text size, dyslexia font and more.",
    ],
  },

  // The Python API in backend/ (features.backend). Set NEXT_PUBLIC_API_URL when it is online.
  api: { url: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000" },

  // "rust": Rust compiled to WebAssembly (falls back to TypeScript if it is not built)
  engine: "ts" as "rust" | "ts",

  widget: { position: "left" as "left" | "right" },

  // Contact details shown on the site
  contact: {
    email: "sandeepmiriyala03@gmail.com",
    linkedin: "https://www.linkedin.com/in/sandeepmiriyala",
    github: "https://github.com/sandeep-miriyala",
    medium: "https://medium.com/@SMiriyala",
    x: "https://x.com/SandeepMiriyala",
    xerj: "https://hub.xerj.org/contributors/sandeepmiriyala03",
    // GitHub profile achievement badges — add more here as you earn them, each shows as its own
    // footer icon automatically (see src/components/yuktai/BrandIcons.tsx + src/app/layout.tsx).
    githubAchievements: {
      pullShark: { title: "Pull Shark", url: "https://github.com/users/sandeep-miriyala/achievements/pull-shark" },
      starstruck: { title: "Starstruck", url: "https://github.com/users/sandeep-miriyala/achievements/starstruck" },
    },
    // Your 30-minute booking page. Best: a Google Calendar appointment schedule (bookings go
    // straight into your Google Calendar and email). Calendly and Cal.com links work too.
    // Leave empty until it's ready: "Book a call" then opens an email instead.
    booking: "https://calendly.com/sandeepmiriyala03/30min",
  },
};

export default config;
