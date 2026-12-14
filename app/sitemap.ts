import type { MetadataRoute } from "next";
import { PROJECTS, isLive } from "@/lib/projects";
import { absoluteUrl } from "@/lib/site";

/**
 * Indexable pages only. Left out on purpose: /sprint (noindex, outreach-only)
 * and /concepts/* (fictional-brand demo sites, served with noindex).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    ...PROJECTS.map((p) => ({
      url: absoluteUrl(`/work/${p.slug}`),
      changeFrequency: "yearly" as const,
      priority: isLive(p) ? 0.8 : 0.6,
    })),
  ];
}
