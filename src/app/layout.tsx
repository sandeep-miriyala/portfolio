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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL; // e.g. https://sandeep.miriyala.in once the domain is live

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  title: { default: `${config.title} – Technical Lead: .NET Core, Next.js, RAG and accessibility`, template: `%s · ${config.title}` },
  description: config.description,
  authors: [{ name: "Sandeep Miriyala", url: config.contact.linkedin }],
  openGraph: {
    type: "profile",
    title: `${config.title} – Technical Lead: .NET Core, Next.js, RAG and accessibility`,
    description: config.description,
    images: [{ url: `${base}/og.png`, width: 1200, height: 630, alt: "Sandeep Miriyala, Technical Lead: .NET Core, Next.js, RAG and accessibility" }],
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

export const viewport: Viewport = { themeColor: config.theme.color };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT + LOOK_SCRIPT + MOTION_SCRIPT + SPLASH_SCRIPT + INSTALL_SCRIPT }} />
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
              <p className="pf-foot-links"><span>© 2026 Sandeep Miriyala</span><a href={`mailto:${config.contact.email}`}>{config.contact.email}</a><Link href="/#book">Book a meeting</Link><a href={config.contact.linkedin}>LinkedIn</a><a href={config.contact.github}>GitHub</a><span>Built with <a href={LINKS.docs}>YuktAI</a></span></p>
            </div>
          </footer>
          {config.features.backToTop && <BackToTop />}
        </Providers>
      </body>
    </html>
  );
}
