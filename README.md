# Sandeep Miriyala – portfolio

> **Personal website and personal projects.** Built only in my own free time, on my own devices and accounts. Not related to, created for, or endorsed by my employer or its clients.

My portfolio: Technical Lead for .NET Core, Next.js, SQL Server, RAG with LangChain, and WCAG 2.2 accessibility.

- **Next.js 16** (App Router), created with my own toolkit: `npm create yuktai@latest`
- **YuktAI accessibility panel** (♿): contrast, text size, dyslexia font, reduced motion
- **YuktAI "Ask this page" assistant**: visitors ask about my experience, skills and availability at any time. It answers from the page itself and runs in the visitor's browser (no server, no API key, nothing sent anywhere)
- **Book a 30-minute call**: your Google Calendar appointment schedule (or Calendly / Cal.com), shown inside the site
- **Contact form**: messages are saved in **MongoDB Atlas** and emailed only to you, with a Google Calendar invite when the visitor suggests a time
- **Writing**: 13 Medium stories grouped by topic (`src/data/writing.ts`)
- **More on GitHub**: live repo cards pulled from the public GitHub API (no token needed), refreshed every 6 hours — new repos and star counts show up on their own
- Fonts: Bricolage Grotesque and Atkinson Hyperlegible Next (made for low-vision readers), self-hosted
- Installable (PWA), dark mode (🌙 button in the header, system-aware, no flash on load), keyboard friendly, WCAG 2.2
- Hosted on **Vercel**

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm test         # site checks (run after build) and contact form tests
npm run lint
```

## Where to change things

| What | File |
|---|---|
| Page content (hero, stack map, specialisms, work, skills, FAQ, booking, contact) | `src/app/page.tsx` |
| Years of experience (used everywhere on the page) | `YEARS` in `src/app/page.tsx` |
| Name, description, email, LinkedIn, GitHub, **booking link**, YuktAI features | `yuktai.config.ts` |
| Booking calendar | `src/components/ui/BookCall.tsx` |
| Medium stories | `src/data/writing.ts` |
| "More on GitHub" repo cards (which repos are excluded, how many show) | `src/components/ui/GitHubProjects.tsx` |
| Your photo | put a square `public/photo.jpg` (or `.webp` / `.png`), at least 600 × 600 px |
| Contact form (page, server, logic) | `src/components/ui/ContactForm.tsx`, `src/app/api/contact/route.ts`, `src/lib/contact.ts` |
| Colours and fonts | top of `src/styles/portfolio.css` |
| Suggested questions for the assistant | `src/components/ui/AskMe.tsx` |
| Menu | `src/data/site.ts` |
| Styles | `src/styles/portfolio.css` (YuktAI tokens in `src/styles/tokens.css`) |
| Footer, page title, link preview | `src/app/layout.tsx` |
| Vercel settings and security headers | `next.config.mjs` |
| SEO: link previews, structured data (schema.org Person), sitemap, robots.txt | `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts` |

The assistant answers from what's on the page, so the **FAQ section** is where to put anything recruiters often ask.

## Book a 30-minute call (Google Calendar)

1. Google Calendar → **Create → Appointment schedule** → 30 minutes → set your available hours → **Save**.
2. Click the schedule → **Open booking page** → copy the link.
3. Paste it into `booking` in `yuktai.config.ts`, then commit and push.

Bookings go straight into your Google Calendar, and Google emails you each one. Calendly and Cal.com links work too.
Until `booking` is set, the button opens an email to you with the subject "30-minute call".
The booking calendar only loads when a visitor clicks **Show available times**.

## Contact form: MongoDB + email to you

Each message is **saved in MongoDB Atlas** (collection `messages`) and **emailed only to you**. If the visitor suggests a call time, the email includes a 30-minute **calendar invite** (in your time zone) that Gmail shows with an *Add to calendar* button. Nobody else is invited.

Protection: a hidden honeypot field for bots, same-site check, size limits, input cleaning, and at most 5 messages per hour per visitor. Visitors' IP addresses are never stored, only a one-way hash that expires after an hour.

### Setup (about 10 minutes)
1. **MongoDB Atlas** (free): mongodb.com/atlas → create a free **M0** cluster → **Database Access**: add a user and password → **Network Access**: add `0.0.0.0/0` (Vercel's addresses change) → **Connect → Drivers** → copy the connection string.
2. **Gmail App Password**: myaccount.google.com → Security → turn on 2-Step Verification → myaccount.google.com/apppasswords → create one called "Portfolio" → copy the 16 letters.
3. **Vercel** → your project → Settings → Environment Variables:

| Name | Value |
|---|---|
| `MONGODB_URI` | the connection string from step 1 (with your password filled in) |
| `GMAIL_USER` | `sandeepmiriyala03@gmail.com` |
| `GMAIL_APP_PASSWORD` | the 16 letters from step 2 |
| `CONTACT_TO` | `sandeepmiriyala03@gmail.com` (where messages go) |
| `RATE_SALT` | any random text |

4. Redeploy. Send yourself a test message from the site.

To read messages: MongoDB Atlas → **Browse Collections** → `portfolio` → `messages`, or just your Gmail.
If only one of MongoDB or Gmail is set up, the form still works with that one. See `.env.example` for local testing.

## Deploy on Vercel

1. Push this folder to a new GitHub repo (for example `sandeep-miriyala/portfolio`).
2. On vercel.com: **Add New → Project → Import** that repo. Vercel detects Next.js; keep the defaults and click **Deploy**.
3. Every push to `main` deploys again automatically. Pull requests get preview links.

### Custom domain: sandeep.miriyala.in

1. Vercel → your project → **Settings → Domains** → add `sandeep.miriyala.in`.
2. Vercel shows a DNS record. At your domain provider for `miriyala.in`, add a **CNAME** record: name `sandeep`, value `cname.vercel-dns.com` (use exactly what Vercel shows).
3. Vercel adds HTTPS automatically when the record is live.
4. Vercel → **Settings → Environment Variables** → add `NEXT_PUBLIC_SITE_URL` = `https://sandeep.miriyala.in`, then redeploy. This sets the address used for link previews and search engines.

## Credits

Built with [YuktAI](https://github.com/sandeep-miriyala/yuktai). Font: Anek Latin (SIL Open Font License, `public/fonts/OFL.txt`).

© 2026 Sandeep Miriyala.
