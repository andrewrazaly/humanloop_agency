import type { MetadataRoute } from "next";
import { industries } from "@/lib/industries";
import { legalNav, site } from "@/lib/site";
import { posts } from "@/lib/posts";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/industries",
    ...industries.map((i) => `/industries/${i.slug}`),
    "/how-it-works",
    "/examples",
    "/pricing",
    "/about",
    "/contact",
    "/blog",
    ...posts.map((p) => `/blog/${p.slug}`),
    ...legalNav.map((l) => l.href),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
