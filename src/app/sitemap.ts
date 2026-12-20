import type { MetadataRoute } from "next";

import { projectPath } from "@/data/nav";
import { projects } from "@/data/projects";
import { SITE_CANONICAL, canonicalFor, siteRoutes } from "@/lib/site";

// Required by `output: "export"` — emitted as a static sitemap.xml.
export const dynamic = "force-static";

/** Relative weight of each route; anything unlisted falls back to the default. */
const priorities: Record<string, number> = {
  "/": 1,
  "/projects": 0.9,
  "/about": 0.8,
  "/skills": 0.8,
  "/contact": 0.8,
  "/resume": 0.7,
  "/experience": 0.7,
  "/certifications": 0.6,
};

/**
 * Every exported document: the navigation routes plus each project case study.
 * Section anchors are intentionally excluded — they are not separate pages.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE_CANONICAL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...siteRoutes
      .filter((route) => route !== "/")
      .map((route) => ({
        url: canonicalFor(route),
        lastModified,
        changeFrequency: "monthly" as const,
        priority: priorities[route] ?? 0.6,
      })),
    ...projects.map((project) => ({
      url: canonicalFor(projectPath(project.id)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.55,
    })),
  ];
}
