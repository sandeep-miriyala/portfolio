import Link from "next/link";
import type { Metadata, Viewport } from "next";
import config from "@config";
import Header from "@/components/yuktai/Header";
import Providers from "@/components/yuktai/Providers";
import BackToTop from "@/components/yuktai/BackToTop";
import { INSTALL_SCRIPT, THEME_SCRIPT } from "@/components/yuktai/theme";
import { LOOK_SCRIPT } from "@/components/yuktai/look";
import Logo from "@/components/yuktai/Logo";
import { MailIcon, GitHubIcon, LinkedInIcon, MediumIcon, XIcon, StarIcon, PullSharkIcon } from "@/components/yuktai/BrandIcons";
import { CalendarIcon } from "@yuktishaalaa/yuktai/icons";
import { MOTION_SCRIPT, SPLASH_SCRIPT } from "@yuktishaalaa/yuktai/head";
import { YuktaiSplash } from "@yuktishaalaa/yuktai/experience";
import { LINKS } from "@/data/site";
import "@/styles/globals.css";
import "@/styles/portfolio.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Falls back to the live Vercel URL (no custom domain is configured) so link previews,
// JSON-LD, the sitemap and robots.txt still resolve to a real absolute URL before
// NEXT_PUBLIC_SITE_URL is set on Vercel, instead of silently defaulting to localhost.
// If a custom domain is ever configured later, set NEXT_PUBLIC_SITE_URL and this follows it.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sandeepmiriyala.vercel.app";

const TITLE = `${config.title} – Technical Lead: .NET Core, Next.js, RAG and accessibility`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  // Google Search Console → Add property → URL prefix → https://sandeepmiriyala.vercel.app/
  // → Verify → HTML tag method shows a line like <meta name="google-site-verification"
  // content="AbC123..." />. Replace just the placeholder string below with that content="..."
  // value (keep the quotes), redeploy, then click Verify on the Search Console page.
  // Bing Webmaster Tools' "Import from Google Search Console" option reuses this same
  // verification once Google's succeeds, so one token covers both — no separate Bing tag needed.
  verification: { google: "REPLACE_WITH_YOUR_GOOGLE_SITE_VERIFICATION_TOKEN" },
  title: { default: TITLE, template: `%s · ${config.title}` },
  description: config.description,
  authors: [{ name: "Sandeep Miriyala", url: config.contact.linkedin }],
  openGraph: {
    type: "profile",
    url: "/",
    siteName: config.title,
    locale: "en_US",
    title: TITLE,
    description: config.description,
    images: [{ url: `${base}/og.png`, width: 1200, height: 630, alt: "Sandeep Miriyala, Technical Lead: .NET Core, Next.js, RAG and accessibility" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: config.description,
    images: [`${base}/og.png`],
  },
  manifest: `${base}/manifest.json`,
  icons: {
    icon: [
      { url: `${base}/favicon.ico`, sizes: "48x48" },
      { url: `${base}/icons/favicon.svg`, type: "image/svg+xml" },
      { url: `${base}/icons/favicon-32.png`, sizes: "32x32", type: "image/png" },
    ],
    apple: `${base}/icons/apple-touch-icon.png`,
  },
};

// JSON-LD (schema.org Person): lets Google show a knowledge-panel-style result
// and is also a second, structured source the "Ask this page" assistant can draw on.
const PERSON_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sandeep Miriyala",
  jobTitle: "Technical Lead",
  description: config.description,
  url: siteUrl,
  image: `${siteUrl}${base}/og.png`,
  email: `mailto:${config.contact.email}`,
  sameAs: [config.contact.linkedin, config.contact.github, config.contact.medium, config.contact.xerj].filter(Boolean),
  knowsAbout: [".NET Core", "ASP.NET Core", "Next.js", "SQL Server", "RAG", "LangChain", "WCAG 2.2 accessibility"],
};

export const viewport: Viewport = { themeColor: config.theme.color };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT + LOOK_SCRIPT + MOTION_SCRIPT + SPLASH_SCRIPT + INSTALL_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSONLD) }} />
      </head>
      <body>
        <span id="top" aria-hidden="true" />
        {/* Loading screen: your logo and "Welcome" in 7 languages, once per tab */}
        {config.features.splash && (
          <YuktaiSplash title={config.title} minMs={config.splash.seconds * 1000} tips={config.splash.tips} logo={<span className="splash-brand"><Logo size={88} /><strong>{config.title}</strong></span>} />
        )}
        <a className="skip" href="#main">Skip to content</a>
        <Providers>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <footer className="footer">
            <div className="wrap pf-foot-disclaimer-wrap">
              <p className="pf-foot-disclaimer">
                A personal site, built in my own time, not linked to my employer or its clients.
              </p>
            </div>
            <div className="footer-fixed">
            <div className="wrap footer-in">
              <span className="pf-foot-copy">© {new Date().getFullYear()} Sandeep Miriyala</span>
              <div className="pf-foot-icons">
              <a href={`mailto:${config.contact.email}`} title={config.contact.email} aria-label={`Email ${config.contact.email}`}><MailIcon size={16} /></a>
              {config.contact.booking ? (
                <a href={config.contact.booking} target="_blank" rel="noopener noreferrer" title="Book a meeting" aria-label="Book a meeting"><CalendarIcon size={16} aria-hidden="true" /></a>
              ) : (
                <Link href="/#book" title="Book a meeting" aria-label="Book a meeting"><CalendarIcon size={16} aria-hidden="true" /></Link>
              )}
              <a href={config.contact.github} target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub"><GitHubIcon size={16} /></a>
              <a href={config.contact.githubAchievements.pullShark.url} target="_blank" rel="noopener noreferrer" title={`GitHub achievement: ${config.contact.githubAchievements.pullShark.title}`} aria-label={`GitHub achievement: ${config.contact.githubAchievements.pullShark.title}`}><PullSharkIcon size={16} /></a>
              <a href={config.contact.githubAchievements.starstruck.url} target="_blank" rel="noopener noreferrer" title={`GitHub achievement: ${config.contact.githubAchievements.starstruck.title}`} aria-label={`GitHub achievement: ${config.contact.githubAchievements.starstruck.title}`}><StarIcon size={16} /></a>
              <a href={config.contact.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn"><LinkedInIcon size={16} /></a>
              <a href={config.contact.medium} target="_blank" rel="noopener noreferrer" title="Medium" aria-label="Medium"><MediumIcon size={16} /></a>
              <a href={config.contact.x} target="_blank" rel="noopener noreferrer" title="X" aria-label="X"><XIcon size={16} /></a>
              <a href={config.contact.xerj} target="_blank" rel="noopener noreferrer" title="XERJ Corpus Hub contributor" aria-label="XERJ Corpus Hub contributor">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://hub.xerj.org/contributors/sandeepmiriyala03/badge.svg" alt="XERJ Corpus Hub contributor" height={18} />
              </a>
              <a className="pf-foot-credit" href={LINKS.yuktai} target="_blank" rel="noopener noreferrer" title="Built with YuktAI">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${base}/icons/yuktai-mark.png`} alt="" width={16} height={16} />
                <span className="pf-foot-credit-text">Built with YuktAI</span>
              </a>
              </div>
            </div>
            </div>
          </footer>
          {config.features.backToTop && <BackToTop />}
        </Providers>
      </body>
    </html>
  );
}
