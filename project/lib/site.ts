/** Writes the articles. Add official profile links to `profiles` once they’re confirmed. */
export const author = {
  name: "Andrew Razaly",
  title: "Founder",
  href: "/authors/andrew-razaly",
  bio: "Andrew Razaly founded Humanloop and leads it from Brisbane.",
  topics: ["AI voice receptionists", "AI agents", "Workflow automation", "Human-in-the-loop AI"],
  profiles: [] as string[],
};

export const site = {
  name: "Humanloop",
  legalName: "Humanloop Australia Pty Ltd",
  url: "https://www.humanloop.com.au",
  email: "hello@humanloop.com.au",
  phone: "+61 416 985 899",
  phoneHref: "tel:+61416985899",
  address: { street: "111 Eagle Street", city: "Brisbane", state: "Queensland" },
  abn: "59 323 806 467",
  abnHref: "https://abr.business.gov.au/ABN/View?abn=59323806467",
  description:
    "Brisbane AI and automation agency. AI video, websites, voice receptionists, ads and custom agents. Your team signs off the work.",
};

export type NavItem = { title: string; href: string; note: string };
export type NavGroup = {
  title: string;
  href: string;
  items?: NavItem[];
  /** Used by the wide Services menu. */
  columns?: { title: string; href: string; items: { title: string; href: string }[] }[];
};

export const industriesNav: NavItem[] = [
  { title: "Law firms", href: "/industries/law-firms", note: "Enquiries, content and follow-up" },
  { title: "Online stores", href: "/industries/online-stores", note: "Ads, support and product admin" },
];

export const researchNav: NavItem[] = [
  { title: "Which AI makes the most money?", href: "/research", note: "Published results, and our own tests" },
  { title: "Project Buffet", href: "/blog/project-buffet-ai-agents-autonomous-trading", note: "Can an agent earn on its own?" },
  { title: "All articles", href: "/blog", note: "Costs, rules and how-to" },
];

export const legalNav = [
  { title: "Privacy", href: "/privacy" },
  { title: "Terms", href: "/terms" },
  { title: "Cookies", href: "/cookies" },
  { title: "GDPR", href: "/gdpr" },
];
