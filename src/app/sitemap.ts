import type { MetadataRoute } from "next";
import { INSIGHTS_LIST, PROJECTS_LIST } from "@/data/studioData";
import { SERVICE_LANDING_PAGES } from "@/data/servicePages";
import { PAGE_SEO, insightIsoDate, toCanonicalUrl } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = Object.values(PAGE_SEO)
    .filter(
      (entry) =>
        !entry.noindex &&
        !entry.path.includes("#") &&
        !entry.path.startsWith("/api")
    )
    .map((entry) => ({
      url: toCanonicalUrl(entry.path),
      lastModified: entry.lastModified,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
    }));

  const servicePages: MetadataRoute.Sitemap = SERVICE_LANDING_PAGES.map(
    (srv) => ({
      url: toCanonicalUrl(`/services/${srv.slug}`),
      lastModified: "2026-12-24",
      changeFrequency: "monthly",
      priority: 0.9,
    })
  );

  const projectPages: MetadataRoute.Sitemap = PROJECTS_LIST.map((project) => ({
    url: toCanonicalUrl(`/projects/${project.id}`),
    lastModified: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const insightPages: MetadataRoute.Sitemap = INSIGHTS_LIST.map((article) => ({
    url: toCanonicalUrl(`/insights/${article.id}`),
    lastModified: insightIsoDate(article),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...servicePages, ...projectPages, ...insightPages];
}
