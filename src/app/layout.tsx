import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import Script from "next/script";
import { NavProgress } from "@/components/layout/nav-progress";
import { ThemeScript } from "@/components/theme/theme-script";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: {
    default: `${site.name} | WordPress, Full Stack and No-Code Developer`,
    template: `%s | ${site.name}`,
  },
  description:
    "WordPress sites, web apps and event tech with the bookings, payments and tickets behind them. Built by Daniels, for clients across the US, Europe and Africa.",
  // Google Search Console ownership tag (URL prefix property). Set GOOGLE_SITE_VERIFICATION in
  // Vercel to the code from the "HTML tag" method; no tag renders while it is unset.
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  // colour-ok: browser chrome colour per system theme, matches --color-canvas
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080a" }, // colour-ok: dark canvas
    { media: "(prefers-color-scheme: light)", color: "#f6f7f5" }, // colour-ok: light canvas
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const umamiId = process.env.NEXT_PUBLIC_UMAMI_ID;
  return (
    <html lang="en" className={`${interTight.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-mint px-4 py-2 font-semibold text-on-mint focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <NavProgress />
        {children}
        {umamiId && (
          // Cookieless visit counts (no consent banner needed). Reads utm_* tags from the URL.
          // data-domains keeps previews and local runs out of the numbers.
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id={umamiId}
            data-domains="dadadaniels.vercel.app"
            strategy="lazyOnload"
          />
        )}
      </body>
    </html>
  );
}
