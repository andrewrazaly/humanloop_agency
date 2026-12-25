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
    "Brisbane AI and automation agency. We build agents for ads, content, leads and admin, and your team signs off the work.",
};

export type NavGroup = { title: string; href: string; items?: { title: string; href: string; note: string }[] };

export const mainNav: NavGroup[] = [
  {
    title: "Services",
    href: "/services",
    items: [
      { title: "Search ads", href: "/services/ai-search-ads", note: "Google Ads watched all day" },
      { title: "SEO content", href: "/services/content-generation", note: "Drafted for you to edit" },
      { title: "Lead management", href: "/services/lead-management", note: "Enquiries answered and followed up" },
      { title: "Custom AI agents", href: "/services/ai-agents", note: "Built around one job" },
      { title: "App development", href: "/services/app-development", note: "Portals, dashboards, internal tools" },
    ],
  },
  {
    title: "Industries",
    href: "/industries",
    items: [
      { title: "Law firms", href: "/industries/law-firms", note: "Enquiries, content and follow-up" },
      { title: "Online stores", href: "/industries/online-stores", note: "Ads, support and product admin" },
    ],
  },
  { title: "How it works", href: "/how-it-works" },
  { title: "Examples", href: "/examples" },
  { title: "Pricing", href: "/pricing" },
  { title: "Insights", href: "/blog" },
  { title: "About", href: "/about" },
];

export const legalNav = [
  { title: "Privacy", href: "/privacy" },
  { title: "Terms", href: "/terms" },
  { title: "Cookies", href: "/cookies" },
  { title: "GDPR", href: "/gdpr" },
];

export const servicesNav = mainNav[0].items!;
export const industriesNav = mainNav[1].items!;
