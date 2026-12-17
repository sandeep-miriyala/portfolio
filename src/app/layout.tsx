import Link from "next/link";
import type { Metadata, Viewport } from "next";
import config from "@config";
import Header from "@/components/yuktai/Header";
import Providers from "@/components/yuktai/Providers";
import BackToTop from "@/components/yuktai/BackToTop";
import { INSTALL_SCRIPT, THEME_SCRIPT } from "@/components/yuktai/theme";
import { LOOK_SCRIPT } from "@/components/yuktai/look";
import Logo from "@/components/yuktai/Logo";
import { MOTION_SCRIPT, SPLASH_SCRIPT } from "@yuktishaalaa/yuktai/head";
import { YuktaiSplash } from "@yuktishaalaa/yuktai/experience";
import { LINKS } from "@/data/site";
import "@/styles/globals.css";
import "@/styles/portfolio.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Falls back to the documented custom domain (see README → "Custom domain") so link
// previews and JSON-LD still resolve to an absolute URL before NEXT_PUBLIC_SITE_URL
// is set on Vercel, instead of silently defaulting to http://localhost:3000.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sandeep.miriyala.in";

const TITLE = `${config.title} – Technical Lead: .NET Core, Next.js, RAG and accessibility`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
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
        {/* Loading screen: your logo and "Welcome" in 7 languages, once per tab */}
        {config.features.splash && (
          <YuktaiSplash title={config.title} minMs={config.splash.seconds * 1000} tips={config.splash.tips} logo={<span className="splash-brand"><Logo size={88} /><strong>{config.title}</strong></span>} />
        )}
        <a className="skip" href="#main">Skip to content</a>
        <Providers>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <footer className="footer">
            <div className="wrap footer-in">
              <p className="pf-personal">
                <strong>Personal website and personal projects.</strong> Built only in my own free time, on my own devices and accounts.
                Not related to, created for, or endorsed by my employer or its clients.
              </p>
              <p className="pf-foot-links">
                <span>© 2026 Sandeep Miriyala</span>
                <a href={`mailto:${config.contact.email}`}>{config.contact.email}</a>
                {config.contact.booking ? (
                  <a href={config.contact.booking} target="_blank" rel="noopener noreferrer">Book a meeting</a>
                ) : (
                  <Link href="/#book">Book a meeting</Link>
                )}
                <a href={config.contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href={config.contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href={config.contact.medium} target="_blank" rel="noopener noreferrer">Medium</a>
                <a href={config.contact.xerj} target="_blank" rel="noopener noreferrer">XERJ Corpus Hub</a>
                <span>Built with <a href={LINKS.docs}>YuktAI</a></span>
              </p>
            </div>
          </footer>
          {config.features.backToTop && <BackToTop />}
        </Providers>
      </body>
    </html>
  );
}
