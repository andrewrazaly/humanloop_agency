import { sitemapFile } from "@/lib/sitemap";

export const dynamic = "force-static";
export const revalidate = 3600;
export const GET = () => sitemapFile("sitemap-services.xml");
