import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  if (!base) return [];
  return [{ url: base, priority: 1 }, ...projects.map(({ slug }) => ({ url: `${base}/work/${slug}`, priority: 0.8 }))];
}
