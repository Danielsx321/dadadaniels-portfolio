import type { MetadataRoute } from "next";
import { lanes } from "@/content/lanes";
import { getCaseStudies } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";

// Upwork-safe /w pages are deliberately left out: they are noindex copies.
// No lastModified: the build time would tell Google every page changed on every deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl().origin;
  const pages = ["", "/work", "/about", "/contact", ...lanes.map((l) => l.href)];
  return [
    ...pages.map((path) => ({
      url: `${base}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...getCaseStudies().map((s) => ({
      url: `${base}/work/${s.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
