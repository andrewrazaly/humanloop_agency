/** What an ad adds to the link, so each enquiry can be traced to the ad that brought it. */
export const adKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
] as const;

export type AdSource = Partial<Record<(typeof adKeys)[number], string>>;

export function readAdSource(search: string): AdSource {
  const q = new URLSearchParams(search);
  const found: AdSource = {};
  for (const key of adKeys) {
    const value = q.get(key);
    if (value) found[key] = value.slice(0, 300);
  }
  return found;
}
