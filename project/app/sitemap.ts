import type { MetadataRoute } from "next";
import { industries } from "@/lib/industries";
import { posts } from "@/lib/posts";
import { services } from "@/lib/services";
import { legalNav, site } from "@/lib/site";

/**
 * Google only trusts these dates if they're accurate, so change one when the
 * words on that page change, and not on every deploy.
 * It ignores priority and changefreq, so they're left out.
 */
const pages: Record<string, string> = {
  "": "2026-12-25",
  "/services": "2026-12-25",
  "/research": "2026-12-25",
  "/industries": "2026-12-25",
  "/how-it-works": "2026-12-25",
  "/examples": "2026-12-25",
  "/pricing": "2026-12-25",
  "/about": "2026-12-25",
  "/contact": "2026-12-25",
  "/blog": "2026-12-25",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, lastModified?: string) => ({ url: `${site.url}${path}`, lastModified });
  return [
    ...Object.entries(pages).map(([path, date]) => entry(path, date)),
    ...services.map((s) => entry(`/services/${s.slug}`, s.updated)),
    ...industries.map((i) => entry(`/industries/${i.slug}`, pages["/industries"])),
    ...posts.map((p) => entry(`/blog/${p.slug}`, p.updated)),
    ...legalNav.map((l) => entry(l.href)),
  ];
}
