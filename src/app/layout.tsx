import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { RevealObserver } from "@/components/reveal-observer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PROFILE } from "@/lib/content";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

// Display: variable grotesk with width + optical-size axes (headlines use a slightly condensed cut).
const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  display: "swap",
});
const sans = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], display: "swap" });

const title = `${PROFILE.name} · Software Engineer`;
const description =
  "Software engineer with 3+ years of experience in React, Next.js, React Native and TypeScript. Currently building construction progress-tracking software at Track3D.";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: { default: title, template: `%s · ${PROFILE.name}` },
  description,
  applicationName: PROFILE.name,
  authors: [{ name: PROFILE.name, url: PROFILE.siteUrl }],
  creator: PROFILE.name,
  keywords: ["Sandeep Valpasani", "Software Engineer", "React", "Next.js", "React Native", "TypeScript", "Portfolio"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: PROFILE.name,
    title,
    description,
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${PROFILE.name}, Software Engineer` }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f5f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0c0e" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the inline script adds .dark to <html> before React hydrates.
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <RevealObserver />
      </body>
    </html>
  );
}
