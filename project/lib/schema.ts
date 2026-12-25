import { levels } from "./services/levels";
import { author, site } from "./site";

/** Facts about the business for search engines. Only add what the site also says in public. */
const ORG = `${site.url}/#organization`;
const PERSON = `${site.url}${author.href}#person`;
const context = "https://schema.org";
const areaServed = [
  { "@type": "City", name: "Brisbane" },
  { "@type": "Country", name: "Australia" },
];
const logo = { "@type": "ImageObject", url: `${site.url}/icon.png` };
const pageUrl = (path: string) => (path === "/" ? site.url : `${site.url}${path}`);
const dollars = (n: number) => `$${n.toLocaleString("en-AU")}`;

/** Still to come from the owner: the postcode, and links to official profiles (sameAs). */
export const organisationSchema = {
  "@context": context,
  "@graph": [
    {
      "@type": ["ProfessionalService", "Organization"],
      "@id": ORG,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo,
      image: `${site.url}/og.png`,
      email: site.email,
      telephone: site.phone,
      description: site.description,
      taxID: site.abn,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: "QLD",
        addressCountry: "AU",
      },
      areaServed,
      priceRange: `${dollars(levels[0].price)}–${dollars(levels[levels.length - 1].price)} AUD`,
      founder: { "@type": "Person", "@id": PERSON, name: author.name, url: `${site.url}${author.href}` },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en-AU",
      publisher: { "@id": ORG },
    },
  ],
};

export const serviceSchema = (s: {
  path: string;
  name: string;
  description: string;
  offers?: { name: string; summary: string; price: number }[];
  audience?: string;
}) => ({
  "@context": context,
  "@type": "Service",
  "@id": `${pageUrl(s.path)}#service`,
  name: s.name,
  serviceType: s.name,
  description: s.description,
  url: pageUrl(s.path),
  areaServed,
  provider: { "@id": ORG },
  audience: s.audience && { "@type": "BusinessAudience", audienceType: s.audience },
  offers: s.offers?.map((o) => ({
    "@type": "Offer",
    name: o.name,
    description: o.summary,
    priceSpecification: { "@type": "PriceSpecification", price: o.price, priceCurrency: "AUD", valueAddedTaxIncluded: true },
  })),
});

export const breadcrumbSchema = (trail: { name: string; href: string }[]) => ({
  "@context": context,
  "@type": "BreadcrumbList",
  itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: pageUrl(c.href) })),
});

export const articleSchema = (p: { path: string; title: string; summary: string; published?: string; updated: string }) => ({
  "@context": context,
  "@type": "Article",
  headline: p.title,
  description: p.summary,
  datePublished: p.published,
  dateModified: p.updated,
  image: `${site.url}/og.png`,
  inLanguage: "en-AU",
  author: { "@type": "Person", "@id": PERSON, name: author.name, url: `${site.url}${author.href}` },
  publisher: { "@type": "Organization", "@id": ORG, name: site.name, logo },
  mainEntityOfPage: pageUrl(p.path),
});

export const authorSchema = {
  "@context": context,
  "@type": "ProfilePage",
  "@id": `${site.url}${author.href}#profilepage`,
  url: `${site.url}${author.href}`,
  inLanguage: "en-AU",
  isPartOf: { "@id": `${site.url}/#website` },
  mainEntity: {
    "@type": "Person",
    "@id": PERSON,
    name: author.name,
    jobTitle: author.title,
    description: author.bio,
    url: `${site.url}${author.href}`,
    worksFor: { "@id": ORG },
    knowsAbout: author.topics,
    sameAs: author.profiles.length ? author.profiles : undefined,
  },
};

/** Only for questions and answers people can read on that page. */
export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@context": context,
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
