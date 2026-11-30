import type { MetadataRoute } from "next";
import { PAPERS } from "./(site)/_components/papers";
import { SITE_PAGES, SITE_URL } from "./(site)/_components/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = SITE_PAGES.map(([path, priority]) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: priority >= 0.9 ? ("weekly" as const) : ("monthly" as const),
    priority,
  }));
  const branches = PAPERS.map(([code]) => ({
    url: `${SITE_URL}/papers/${code.toLowerCase()}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...pages, ...branches];
}
