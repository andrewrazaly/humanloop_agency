import { industries } from "@/lib/industries";
import { livePosts } from "@/lib/posts";
import { services } from "@/lib/services";
import { legalNav, site } from "@/lib/site";

type Entry = { path: string; updated?: string };

/**
 * Google only trusts these dates if they're accurate, so change one when the
 * words on that page change, and not on every deploy.
 */
const core: Entry[] = [
  { path: "", updated: "2026-12-25" },
  { path: "/services", updated: "2026-12-25" },
  { path: "/research", updated: "2026-12-25" },
  { path: "/industries", updated: "2026-12-25" },
  { path: "/how-it-works", updated: "2026-12-26" },
  { path: "/examples", updated: "2026-12-25" },
  { path: "/pricing", updated: "2026-12-25" },
  { path: "/about", updated: "2026-12-25" },
  { path: "/contact", updated: "2026-12-25" },
  { path: "/authors/andrew-razaly", updated: "2026-12-26" },
];

/** /sitemap.xml lists these three files, so Search Console can report on each kind of page. */
const sitemaps: Record<string, () => Entry[]> = {
  "sitemap-core.xml": () => [
    ...core,
    ...industries.map((i) => ({ path: `/industries/${i.slug}`, updated: i.updated })),
    ...legalNav.map((l) => ({ path: l.href })),
  ],
  "sitemap-services.xml": () => services.map((s) => ({ path: `/services/${s.slug}`, updated: s.updated })),
  "sitemap-blog.xml": () => [
    {
      path: "/blog",
      updated: livePosts()
        .map((p) => p.updated)
        .sort()
        .at(-1),
    },
    ...livePosts().map((p) => ({ path: `/blog/${p.slug}`, updated: p.updated })),
  ],
};

const xml = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
const ns = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';

export const sitemapIndex = () =>
  xml(
    `<sitemapindex ${ns}>\n${Object.keys(sitemaps)
      .map((name) => `  <sitemap><loc>${site.url}/${name}</loc></sitemap>`)
      .join("\n")}\n</sitemapindex>`,
  );

export const sitemapFile = (name: string) =>
  xml(
    `<urlset ${ns}>\n${sitemaps[name]()
      .map((e) => `  <url><loc>${site.url}${e.path}</loc>${e.updated ? `<lastmod>${e.updated}</lastmod>` : ""}</url>`)
      .join("\n")}\n</urlset>`,
  );
