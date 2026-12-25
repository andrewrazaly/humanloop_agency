import cookies from "@/content/legal/cookies.json";
import gdpr from "@/content/legal/gdpr.json";
import privacy from "@/content/legal/privacy.json";
import terms from "@/content/legal/terms.json";

export type LegalPart = { t: string; href?: string };
export type LegalBlock = { type: string; parts: LegalPart[] };
export type LegalDoc = { title: string; effective: string; updated: string; blocks: LegalBlock[] };

/** Text carried over word for word from the previous site. */
export const legal: Record<string, LegalDoc> = { privacy, terms, cookies, gdpr };
