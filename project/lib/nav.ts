import { serviceGroups } from "./services";
import { industriesNav, researchNav, type NavGroup } from "./site";

/** Built on the server and passed to the header, so the service text isn't sent to the browser. */
export const mainNav: NavGroup[] = [
  {
    title: "Services",
    href: "/services",
    columns: serviceGroups.map((g) => ({
      title: g.name,
      href: `/services#${g.id}`,
      items: g.services.map((s) => ({ title: s.name, href: `/services/${s.slug}` })),
    })),
  },
  { title: "Industries", href: "/industries", items: industriesNav },
  { title: "How it works", href: "/how-it-works" },
  { title: "Examples", href: "/examples" },
  { title: "Pricing", href: "/pricing" },
  { title: "Research", href: "/research", items: researchNav },
  { title: "About", href: "/about" },
];
