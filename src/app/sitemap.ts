import type { MetadataRoute } from "next";

import { SITE_CANONICAL } from "@/lib/site";

// Required by `output: "export"` — emitted as a static sitemap.xml.
export const dynamic = "force-static";

/**
 * This portfolio is a single page, so the sitemap lists the one canonical URL.
 * Section anchors are intentionally excluded — they are not separate documents.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_CANONICAL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
