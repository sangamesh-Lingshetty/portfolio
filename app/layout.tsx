import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { profile } from "@/content/profile";
import { nav, seo } from "@/content/site";
import { ClientChrome } from "@/components/chrome/client-chrome";
import { Nav } from "@/components/chrome/nav";
import { CALM_KEY } from "@/lib/constants";
import { siteJsonLd } from "@/lib/site";

import "./globals.css";

// Geist (body) and Instrument Serif (the hero's accent) are preloaded with
// display "optional": on a normal connection they arrive in time and render as
// designed; on a slow first visit the metric-matched fallback stays for that
// page load instead of swapping mid-read and re-wrapping the hero (layout shift).
// Geist Mono only appears in fixed-size spots, so it loads lazily with "swap".
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "optional" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "optional",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.site.url),
  title: seo.home.title,
  description: seo.home.description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.site.url }],
  creator: profile.name,
  openGraph: {
    type: "website",
    siteName: profile.name,
    url: "/",
    title: seo.home.title,
    description: seo.home.description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: seo.home.title, description: seo.home.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#060913",
  colorScheme: "dark",
};

/** Runs before first paint: enables JS-only reveals and restores calm mode. */
const PRE_PAINT = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('${CALM_KEY}')==='1')d.classList.add('calm')}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${geistMono.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          {nav.skipLink}
        </a>
        <Nav />
        <ClientChrome />
        {children}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
