import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AppProviders } from "@/components/providers/AppProviders";
import { Backdrop } from "@/components/ui/Backdrop";
import { profile, socials } from "@/data/profile";
import { SITE_CANONICAL, SITE_URL, siteConfig } from "@/lib/site";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

/**
 * High-contrast serif used for the cinematic display moments — the case-study
 * titles, the journey heading and the large numerals. It is the one place in
 * the system where type is allowed to feel engraved rather than engineered.
 */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteConfig.title,
    template: `%s | ${profile.displayName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.shortName,
  keywords: [...siteConfig.keywords],
  authors: [{ name: profile.fullName }],
  creator: profile.fullName,
  publisher: profile.fullName,
  category: "technology",
  alternates: { canonical: SITE_CANONICAL },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.displayName,
  jobTitle: "AI & Machine Learning Student",
  description: siteConfig.description,
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mettupalayam",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "KGiSL Institute of Technology",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Nanjiah Lingammal Polytechnic College",
    },
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Software Development",
    "Web Development",
    "Intelligent Automation",
  ],
  sameAs: socials.map((social) => social.href),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${cormorant.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          // Structured data for search engines.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="relative min-h-dvh overflow-x-hidden antialiased">
        {/* Reveal-on-scroll is enhanced by GSAP; without JavaScript every
            section is shown immediately instead of staying invisible. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>

        <a
          href="#main-content"
          className="sr-only rounded-full bg-gold px-4 py-2 text-sm font-medium text-obsidian focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300]"
        >
          Skip to content
        </a>

        <Backdrop />

        <AppProviders>
          {/* The navigation and footer are part of the shell, so every route
              shares one nav instance and the golden indicator never remounts. */}
          <Navbar />
          <main id="main-content" className="relative">
            {children}
          </main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
