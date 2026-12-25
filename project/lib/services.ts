export type Service = {
  slug: string;
  name: string;
  /** Value sent with the contact form. */
  formLabel: string;
  headline: string;
  intro: string;
  agent: string;
  you: string;
  agentJobs: string[];
  yourJobs: string[];
  included: { title: string; body: string }[];
  worksWith: string;
  exampleId: string;
  metaTitle: string;
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "ai-search-ads",
    name: "Search ads",
    formLabel: "Search ads",
    headline: "Your ads get checked all day. You approve the spend.",
    intro:
      "Most accounts get a proper look once a week, if that. An agent can read the search terms every morning, find the waste and write the fix. You decide whether it goes live.",
    agent: "Reads search terms, bids and budgets through the day. Flags waste and writes new ad variations.",
    you: "Budget changes, and any new ad before it runs.",
    agentJobs: [
      "Reads the search terms report and lists what to block",
      "Spots campaigns running out of budget too early in the day",
      "Writes ad variations to test against your current ones",
      "Puts together a short report in plain English",
    ],
    yourJobs: ["Approve budget moves", "Approve new ads and landing pages", "Set the most it can spend or shift in a day"],
    included: [
      { title: "Account review", body: "We go through the account by hand first, so the agent starts from a clean structure." },
      { title: "Conversion tracking", body: "An agent can only chase what it can measure. We check that calls, forms and sales are counted properly." },
      { title: "Bid and budget rules", body: "Written limits it can’t cross, in dollars, agreed with you." },
      { title: "Ad testing", body: "New variations drafted from what people search for, tested one change at a time." },
    ],
    worksWith: "Google Ads, Microsoft Ads, Facebook and Instagram ads, and LinkedIn ads.",
    exampleId: "ads",
    metaTitle: "AI search ads management in Brisbane",
    metaDescription:
      "An AI agent checks your Google Ads every day, finds wasted spend and drafts the fix. You approve every budget change and every new ad.",
  },
  {
    slug: "content-generation",
    name: "SEO content",
    formLabel: "SEO content",
    headline: "It drafts. You edit. Google gets something worth reading.",
    intro:
      "An agent follows the news and searches in your field, suggests what to write next and drafts it in your voice. Nothing gets published until someone who knows the subject has read it.",
    agent: "Follows news and searches in your field. Suggests topics and drafts articles in your tone of voice.",
    you: "Every article, before it’s published.",
    agentJobs: [
      "Watches news and search trends in your field",
      "Suggests a content calendar with a reason for each topic",
      "Drafts articles in your tone of voice, with sources listed",
      "Looks at what competitors rank for and where they’re thin",
    ],
    yourJobs: ["Pick the topics", "Check the facts and add what only you know", "Press publish"],
    included: [
      { title: "Tone of voice", body: "We test drafts against writing you already like until the two are hard to tell apart." },
      { title: "Topic plan", body: "Grouped by what your customers are trying to work out, not by keyword volume alone." },
      { title: "Source list", body: "Each draft shows where its facts came from, so checking it is quick." },
      { title: "Your CMS", body: "Drafts land in the system you publish from, saved as drafts." },
    ],
    worksWith: "WordPress, Webflow, Shopify, Google Docs, and most systems with a drafts folder.",
    exampleId: "article",
    metaTitle: "AI SEO content with a human editor",
    metaDescription:
      "An AI agent researches topics and drafts articles in your tone of voice, with sources. You check, edit and publish.",
  },
  {
    slug: "lead-management",
    name: "Lead management",
    formLabel: "Lead management",
    headline: "Every enquiry gets an answer, even the 9pm ones.",
    intro:
      "Leads go cold while they wait. An agent can read an enquiry when it arrives, work out what it’s about, draft the reply and book the meeting. You choose which replies it can send alone.",
    agent: "Answers new enquiries, sorts them by type and value, follows up by email and books meetings.",
    you: "First replies, until you trust them. Anything unusual, always.",
    agentJobs: [
      "Reads each enquiry and sorts it by type, urgency and fit",
      "Drafts a reply that answers the question asked",
      "Follows up by email when someone goes quiet",
      "Offers times from your calendar and books the meeting",
    ],
    yourJobs: ["Approve first replies", "Decide what counts as a good lead", "Take over any conversation, any time"],
    included: [
      { title: "Lead sorting", body: "Your rules for what’s urgent, what’s a good fit and what to politely turn down." },
      { title: "Email follow-up", body: "Short sequences for each type of enquiry, written in your voice." },
      { title: "Meeting booking", body: "Real gaps from your real calendar, with the buffers you like." },
      { title: "CRM updates", body: "Notes and stages filled in after every contact, so nobody has to remember." },
    ],
    worksWith: "HubSpot, Mailchimp, ActiveCampaign, Gmail, Outlook, and Google or Microsoft calendars.",
    exampleId: "law",
    metaTitle: "AI lead management and follow-up",
    metaDescription:
      "An AI agent reads every enquiry, drafts the reply, follows up and books meetings. You approve what gets sent.",
  },
  {
    slug: "ai-agents",
    name: "Custom AI agents",
    formLabel: "Custom AI agent",
    headline: "One agent. One job. Your rules.",
    intro:
      "If a job has steps you could write down for a new starter, an agent can probably do most of it. We build it around that one job, connect it to your tools and mark the points where it has to stop and ask.",
    agent: "Handles one job from start to finish: competitor checks, LinkedIn outreach, a founder’s inbox.",
    you: "What it can touch, and who it can contact.",
    agentJobs: [
      "Competitor watch: prices, offers and launches, summed up weekly",
      "LinkedIn outreach: finds people, drafts a first message for each",
      "Founder’s assistant: sorts the inbox and prepares the day",
      "Support: answers common questions and passes on the rest",
    ],
    yourJobs: ["Choose the job", "Set what it may read, write and send", "Approve at the points you mark"],
    included: [
      { title: "Job mapping", body: "We sit with whoever does the job now and write down every step, odd ones included." },
      { title: "Permissions", body: "The agent gets access to what the job needs and nothing else." },
      { title: "Testing on past work", body: "Before it goes near a customer, it runs on examples where you already know the right answer." },
      { title: "A full log", body: "Every step it took and every decision a person made, kept in one place." },
    ],
    worksWith: "Most tools with an API. If yours doesn’t have one, tell us and we’ll say honestly whether it’s worth it.",
    exampleId: "outreach",
    metaTitle: "Custom AI agents, built in Brisbane",
    metaDescription:
      "We build AI agents around one job in your business, connect them to your tools and mark the points where a person has to approve.",
  },
  {
    slug: "app-development",
    name: "App development",
    formLabel: "App development",
    headline: "When a spreadsheet can’t hold it any more.",
    intro:
      "Sometimes the job needs a screen of its own: a customer portal, an approvals queue, a dashboard that shows one true number. We design and build web and mobile apps, with the automation wired in from the start.",
    agent: "Fills the app with work: data pulled in, drafts prepared, alerts raised.",
    you: "Scope, designs, and every release.",
    agentJobs: [
      "Pulls data from the systems you already pay for",
      "Prepares drafts and summaries inside the app",
      "Raises an alert when a number looks wrong",
      "Runs automated tests before each release",
    ],
    yourJobs: ["Agree the scope and the price", "Approve designs before we build", "Approve each release"],
    included: [
      { title: "Web and mobile apps", body: "Customer portals, booking tools, internal dashboards and approval queues." },
      { title: "Integrations", body: "Connected to your CRM, accounting, store or booking system." },
      { title: "Logins and roles", body: "Staff see what they need. Customers see only their own details." },
      { title: "Care after launch", body: "Updates, fixes and small changes once people start using it." },
    ],
    worksWith: "Web, iPhone and Android, connected to the systems you already run.",
    exampleId: "refund",
    metaTitle: "App development with AI built in",
    metaDescription:
      "Customer portals, dashboards and internal tools with automation wired in. Designed and built in Brisbane.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
