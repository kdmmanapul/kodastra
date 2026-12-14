import type { MetadataRoute } from "next";
import { PROJECTS, isLive } from "@/lib/projects";
import { SERVICE_LIST } from "@/lib/services";
import { absoluteUrl } from "@/lib/site";

/**
 * Indexable pages only. Left out on purpose: /sprint (noindex, outreach-only)
 * and /concepts/* (fictional-brand demo sites, served with noindex).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/services"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/start"), changeFrequency: "yearly", priority: 0.5 },
    ...SERVICE_LIST.map((s) => ({
      url: absoluteUrl(`/services/${s.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...PROJECTS.map((p) => ({
      url: absoluteUrl(`/work/${p.slug}`),
      changeFrequency: "yearly" as const,
      priority: isLive(p) ? 0.8 : 0.6,
    })),
  ];
}
