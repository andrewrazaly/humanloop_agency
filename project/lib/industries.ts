export type Industry = {
  slug: string;
  name: string;
  headline: string;
  intro: string;
  queue: string[];
  jobs: { title: string; agent: string; you: string; service: string }[];
  care: { title: string; body: string }[];
  exampleId: string;
  metaTitle: string;
  metaDescription: string;
};

export const industries: Industry[] = [
  {
    slug: "law-firms",
    name: "Law firms",
    headline: "More of the right matters. Less typing at night.",
    intro:
      "Enquiries arrive when solicitors are in court, in meetings or at dinner. We build agents that get the reply, the article and the follow-up ready, and leave the judgement with the people who hold the practising certificates.",
    queue: [
      "Enquiry forms nobody has opened since Friday",
      "The article you meant to write when the law changed",
      "Quotes sent, never followed up",
      "Google Ads paying for the wrong practice area",
    ],
    jobs: [
      {
        title: "Enquiry intake",
        agent: "Sorts by practice area, checks for conflicts, drafts a reply with times.",
        you: "Approve the reply. Decide whether to act.",
        service: "lead-management",
      },
      {
        title: "Follow-up by practice area",
        agent: "Sends the right information at the right pace: estates, family, property.",
        you: "Write the rules. Step in when someone replies.",
        service: "lead-management",
      },
      {
        title: "Articles on legal changes",
        agent: "Spots the change, drafts the explainer, lists its sources.",
        you: "A lawyer reads every word before it goes out.",
        service: "content-generation",
      },
      {
        title: "Google Ads",
        agent: "Separates people who need a lawyer from people doing homework.",
        you: "Set the budget for each practice area.",
        service: "ai-search-ads",
      },
    ],
    care: [
      { title: "No legal advice", body: "Agents draft, sort and schedule. They don’t tell clients where they stand." },
      { title: "Client details", body: "We agree what the agent can read before it reads anything, and it gets access to nothing else." },
      { title: "A record", body: "Who approved what, and when, is written down every time." },
    ],
    exampleId: "law",
    metaTitle: "AI automation for law firms",
    metaDescription:
      "AI agents that handle enquiry intake, follow-up, articles and Google Ads for Australian law firms. A lawyer approves everything that goes out.",
  },
  {
    slug: "online-stores",
    name: "Online stores",
    headline: "Run the store. Not the inbox.",
    intro:
      "In a small store the same few people do ads, email, support and product listings. We build agents that take the repeat work from each role, so the people who know the product can spend their day on it.",
    queue: [
      "“Where’s my order?” for the ninth time today",
      "Forty new products with no descriptions",
      "An ad set that stopped working last Tuesday",
      "A competitor’s sale you heard about from a customer",
    ],
    jobs: [
      {
        title: "Customer support",
        agent: "Looks up the order, checks the policy, drafts the answer.",
        you: "Approve refunds and anything out of the ordinary.",
        service: "ai-customer-support",
      },
      {
        title: "Ads",
        agent: "Checks spend and sales daily, drafts new variations.",
        you: "Approve budgets and creative.",
        service: "ai-search-ads",
      },
      {
        title: "Product listings and email",
        agent: "Writes descriptions and campaigns in your brand’s voice.",
        you: "Edit, then publish.",
        service: "ai-product-photography",
      },
      {
        title: "Competitor watch",
        agent: "Tracks prices, offers and launches. Sends a short weekly note.",
        you: "Decide what’s worth answering.",
        service: "competitor-research",
      },
    ],
    care: [
      { title: "Money needs a person", body: "Refunds, discounts and budget changes wait for approval unless you set a limit." },
      { title: "Your voice", body: "We test drafts against writing you already like before a customer sees one." },
      { title: "Busy season", body: "You can turn any step back to manual in the middle of a sale." },
    ],
    exampleId: "refund",
    metaTitle: "AI automation for online stores",
    metaDescription:
      "AI agents for ecommerce support, ads, product listings and competitor tracking. Your team approves refunds, budgets and creative.",
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
