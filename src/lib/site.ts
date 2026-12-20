import { navItems } from "@/data/nav";
import { profile, socials } from "@/data/profile";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

/**
 * Canonical document URL. The static export sets `trailingSlash: true`, so the
 * served page always ends in a slash — the canonical must match it exactly.
 */
export const SITE_CANONICAL = `${SITE_URL}/`;

/** Builds an absolute, trailing-slash-correct URL for any internal route. */
export function canonicalFor(path: string): string {
  const normalised = path === "/" ? "/" : `${path.replace(/\/$/, "")}/`;
  return `${SITE_URL}${normalised}`;
}

export const siteConfig = {
  url: SITE_URL,
  name: `${profile.displayName} | AI & Machine Learning Student`,
  shortName: profile.displayName,
  title: "Siddharth | AI & Machine Learning Student",
  description:
    "Portfolio of Siddharth P — AI & Machine Learning student, software developer and AI automation enthusiast. Beyond The Code.",
  keywords: [
    "Siddharth",
    "Siddharth P",
    "AI Student",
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

/** Every exported route, used by the sitemap and the 404 suggestions. */
export const siteRoutes = navItems.map((item) => item.href);
