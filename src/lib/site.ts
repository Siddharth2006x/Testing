import { profile, socials } from "@/data/profile";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

/**
 * Canonical document URL. The static export sets `trailingSlash: true`, so the
 * served page always ends in a slash — the canonical must match it exactly.
 */
export const SITE_CANONICAL = `${SITE_URL}/`;

export const siteConfig = {
  url: SITE_URL,
  name: `${profile.displayName} | AI & Machine Learning Engineer`,
  shortName: profile.displayName,
  title: "Siddharth | AI & Machine Learning Engineer",
  description:
    "Portfolio of Siddharth P — AI & Machine Learning student, software developer and AI automation enthusiast. Engineering Intelligence. Building the Future.",
  keywords: [
    "Siddharth",
    "Siddharth P",
    "AI Engineer",
    "Machine Learning",
    "Artificial Intelligence",
    "AI & ML Student",
    "Software Developer",
    "AI Automation",
    "Portfolio",
    "React Three Fiber",
    "Three.js",
    "Next.js Developer",
    "KGiSL Institute of Technology",
  ],
  location: profile.location,
  socials,
} as const;
