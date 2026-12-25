export type Industry = {
  slug: string;
  name: string;
  headline: string;
  intro: string;
  queue: string[];
  jobs: { title: string; agent: string; you: string; service: string }[];
  care: { title: string; body: string }[];
  exampleId: string;
  /** How the first job goes, start to finish. Can hold links. */
  first: { title: string; body: string }[];
  /** The service whose three packages are shown as the price. */
  priced: { service: string; title: string };
  faqs: { q: string; a: string }[];
  more: string[];
  /** Date the words on the page last changed. Used in the sitemap, so keep it true. */
  updated: string;
};

export const industries: Industry[] = [
  {
    slug: "law-firms",
    name: "Law firms",
    headline: "More of the right matters. Less typing at night.",
    intro:
      "Enquiries arrive when solicitors are in court, in meetings or at dinner. We build AI agents that sort them, check for conflicts and draft the reply, the follow-up and the article. A solicitor approves anything that goes to a client.",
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
    first: [
      {
        title: "We listen first",
        body: "Whoever opens the enquiries now shows us what they do with them: which matters you take, which you refer on, and what gets asked before anyone books a time.",
      },
      {
        title: "You draw the line",
        body: "Together we write down what the agent can read, what it can say, and the words that make it stop. “Am I liable?” stops it. So does anyone who sounds distressed.",
      },
      {
        title: "It practises on old ones",
        body: "It drafts replies to enquiries you’ve already answered. You compare its version with yours, mark what’s wrong, and we fix it before it sees a new one.",
      },
      {
        title: "Then real ones, with approval",
        body: "Each morning there’s a short queue of drafts to approve, change or bin. Nothing goes out on its own unless you decide it should. Here’s [how that handover works](/how-it-works).",
      },
    ],
    priced: { service: "lead-management", title: "What enquiry intake costs" },
    faqs: [
      {
        q: "Will it give our clients legal advice?",
        a: "No. It drafts, sorts and schedules. When a question needs legal judgement it stops, and a solicitor answers. Anything about a client’s position is read by a solicitor before it leaves.",
      },
      {
        q: "What happens to confidential information?",
        a: "Before we build anything, we write down which inboxes, folders and fields the agent can read, where that information goes and how long it’s kept. You approve the list. If your professional rules, a client or your insurer say something can’t go into an outside system, it stays out. Your law society’s guidance on AI is worth reading too, because it keeps changing.",
      },
      {
        q: "Can it check for conflicts?",
        a: "It can compare the names in a new enquiry with the list you give it and flag anything close, spelling mistakes included. A person decides whether it’s a real conflict.",
      },
      {
        q: "Does it work with our practice management system?",
        a: "Tell us which one you use and we’ll check before you pay for anything. If it has a way for other software to connect, we can usually use it. If it doesn’t, we can start with your website form and your inbox.",
      },
      {
        q: "We’re a small firm. Is it worth it?",
        a: "It depends how many enquiries go cold. Count the ones from last month that waited more than a day for a reply. If it’s one or two, keep doing it by hand. We’ll say so if you ask us.",
      },
      {
        q: "How do we know what it did?",
        a: "Every run leaves a log: what came in, what it drafted, who approved it and when. You choose how long it’s kept.",
      },
    ],
    more: [
      "Phones ringing out while you’re in court? See the [AI voice receptionist](/services/ai-voice-receptionist).",
      "Contracts and briefs piling up? See [document processing](/services/document-processing).",
      "Not sure where to start? An [AI audit](/services/ai-consulting) ranks the jobs for you.",
      "Watch more jobs run, step by step, on the [examples page](/examples).",
    ],
    updated: "2026-12-25",
  },
  {
    slug: "online-stores",
    name: "Online stores",
    headline: "Run the store. Not the inbox.",
    intro:
      "In a small store the same few people do ads, email, support and product listings. We build AI agents that take the repeat work: drafting support replies, checking ad spend, writing listings and watching competitors. You approve the refunds, discounts and budgets.",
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
    first: [
      {
        title: "We read your inbox",
        body: "We start with about 100 past tickets and count what people ask. In most shops a few questions come up again and again, and those are the ones to hand over first.",
      },
      {
        title: "You set the limits",
        body: "What it can promise, when a refund needs you, and which customers always get a person. Faulty items and anyone upset go straight to your team.",
      },
      {
        title: "It learns how you talk",
        body: "It drafts answers to old tickets, and you compare them with what you really sent. Too stiff, too chirpy, wrong about shipping: you tell us, and it becomes a rule.",
      },
      {
        title: "Then live, one topic at a time",
        body: "“Where’s my order?” first, because the answer is a fact. The harder topics follow once you trust it. Here’s [how that handover works](/how-it-works).",
      },
    ],
    priced: { service: "ai-customer-support", title: "What support costs" },
    faqs: [
      {
        q: "Can AI answer customer emails by itself?",
        a: "It can, but don’t start there. At first it drafts and you press send. When you’ve stopped changing a certain kind of reply, let that kind go out alone. You can take it back at any time.",
      },
      {
        q: "Will it give refunds without asking?",
        a: "Not unless you set a limit. It looks up the order, checks your returns policy and tells you what it suggests. Customers have rights under Australian consumer law whatever a store’s policy says, so anything about a faulty item goes to a person.",
      },
      {
        q: "Does it work with our store software?",
        a: "Tell us what your store, helpdesk and email run on, and we’ll check before you pay for anything. If other software can connect to it, we can usually use it.",
      },
      {
        q: "Will the product descriptions sound like us?",
        a: "They’ll be close, then you edit them. We give it writing you already like and a list of words you’d never use. It works from your supplier’s facts, and it leaves a gap where it doesn’t know a size or a material.",
      },
      {
        q: "What happens in a big sale?",
        a: "You choose. Some stores want it doing more when the inbox fills up. Others switch everything back to approval because a mistake costs more that week. Either way takes a minute to change.",
      },
      {
        q: "We only have a few orders a day. Is it worth it?",
        a: "Maybe not for support yet. Listings or product photos might save you more time. If nothing would pay for itself, we’ll tell you.",
      },
    ],
    more: [
      "Need photos and listings for new stock? See [AI product photography](/services/ai-product-photography).",
      "Need videos for your ads? See [UGC product video ads](/services/ai-ugc-video-ads).",
      "Carts left behind? See [AI email marketing](/services/email-marketing).",
      "Watch more jobs run, step by step, on the [examples page](/examples).",
    ],
    updated: "2026-12-25",
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
