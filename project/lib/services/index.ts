import { advise } from "./advise";
import { core } from "./core";
import { found } from "./found";
import { levels } from "./levels";
import { make } from "./make";
import { office } from "./office";
import { packages } from "./packages";
import { sell } from "./sell";
import { groups, type GroupId, type Service } from "./types";

export { groups };
export type { GroupId, Service };

/** The order services appear in, group by group. */
const order: Record<GroupId, string[]> = {
  found: ["ai-search-ads", "content-generation", "ai-search-visibility", "paid-social-ads", "social-media-content", "email-marketing"],
  make: ["ai-ugc-video-ads", "ai-video-production", "ai-product-photography", "web-design", "app-development"],
  sell: [
    "ai-voice-receptionist",
    "lead-management",
    "ai-chatbots",
    "ai-customer-support",
    "ai-outbound-calls",
    "ai-sales-outreach",
    "database-reactivation",
    "review-management",
  ],
  office: [
    "invoice-processing",
    "workflow-automation",
    "document-processing",
    "ai-knowledge-base",
    "ai-reporting",
    "ai-executive-assistant",
    "ai-recruitment",
    "tender-writing",
  ],
  advise: ["ai-agents", "ai-consulting", "ai-training", "managed-ai", "competitor-research"],
};

const all = [...core, ...found, ...make, ...sell, ...office, ...advise];

export const getService = (slug: string) => all.find((s) => s.slug === slug);

const mustGet = (slug: string) => {
  const s = getService(slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
};

export const serviceGroups = groups.map((g) => ({ ...g, services: order[g.id].map(mustGet) }));
export const services: Service[] = serviceGroups.flatMap((g) => g.services);
export const pickServices = (slugs: string[]) => slugs.map(mustGet);

/** The three one-off packages for a service, with prices. */
export const getPackages = (slug: string) =>
  levels.map((l, i) => {
    const [summary, ...items] = packages[slug][i];
    return { ...l, summary, items };
  });

// Catch a service that was written but never given a place, or a link to nothing.
if (services.length !== all.length) throw new Error("A service is missing from the order list");
for (const s of services) {
  if (!packages[s.slug]) throw new Error(`No packages for ${s.slug}`);
  s.related.forEach(mustGet);
}
