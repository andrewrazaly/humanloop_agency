import { run, type Service } from "./types";

export const office: Service[] = [
  {
    slug: "invoice-collection",
    group: "office",
    name: "Invoice collection",
    note: "Overdue invoices chased, politely",
    formLabel: "Invoice collection",
    headline: "Get paid without being the bad guy.",
    intro:
      "Chasing money is awkward, so it gets left until it’s urgent. An agent watches your unpaid invoices, sends the right nudge at the right time, reads the replies and tells you who needs a call. It never threatens and never forgets.",
    agent: "Watches due dates, sends reminders, reads replies and records promises to pay.",
    you: "Payment plans, disputes, and anything firmer than a reminder.",
    agentJobs: [
      "Sends a friendly reminder before the due date, then after it",
      "Changes the tone for a regular who’s a day late and a stranger who’s 60",
      "Reads replies: paid, promised, disputed or lost the invoice",
      "Gives you a short list each Monday of who to ring, and why",
    ],
    yourJobs: ["Approve the wording and timing", "Decide on payment plans", "Make the hard calls"],
    included: [
      { title: "Rules by customer", body: "Your biggest client doesn’t get the same email as a first-timer who’s vanished." },
      { title: "Pay-now links", body: "Every reminder has the invoice and a way to pay it on the spot." },
      { title: "Disputes stop the clock", body: "The moment someone questions an invoice, reminders stop and a person takes over." },
      {
        title: "Phone reminders, if you want them",
        body: "A polite AI call for invoices that emails haven’t shifted, within the contact limits below.",
      },
    ],
    worksWith: "Xero, MYOB, QuickBooks, Stripe, GoCardless, Gmail and Outlook.",
    run: run("Monday’s overdue list", "Fourteen late invoices. Three need a person.", [
      "07:00 Checks Xero: 14 invoices overdue, $18,420 in all",
      "07:02 Drafts 11 reminders in three different tones",
      "07:03 One customer replied “wrong amount”. Stops their reminders",
      "*08:15 Bookkeeper approves ten and holds one: she’s seeing him today",
      "08:16 Sends ten with pay-now links",
      "13:40 Four paid. Records two promises to pay on Friday",
    ]),
    faqs: [
      {
        q: "Doesn’t Xero already send reminders?",
        a: "It does, and if that’s enough, use it. Xero’s reminders go out on a timer. This reads the replies, changes tone, records promises, spots disputes and tells you who to call.",
      },
      {
        q: "Are you a debt collection agency?",
        a: "No. The reminders come from your business, about your own invoices. If something needs a collector or a lawyer, we hand you the full history to give them.",
      },
      {
        q: "Can AI call people about money they owe?",
        a: "Yes, with care. The same limits apply as if you rang them yourself, and some people who owe money are in real trouble. The agent listens for that and passes them to a person.",
      },
      {
        q: "Will it upset good customers?",
        a: "It’s politer than most of us are at 60 days overdue. You approve the wording, and you can leave anyone off the list.",
      },
    ],
    rules: {
      title: "How often you can chase",
      points: [
        "The ACCC and ASIC guideline covers businesses collecting their own debts, not only collectors.",
        "Phone contact: 7:30am to 9pm on weekdays, 9am to 9pm on weekends, never on national public holidays.",
        "No more than three contacts a week or ten a month, and only when there’s a reason.",
        "It’s guidance and not law in itself, but it’s how the regulators read the law.",
      ],
      sources: [
        {
          label: "ASIC RG 96: debt collection guideline",
          href: "https://download.asic.gov.au/media/hw4nf11g/rg96-published-13-april-2021.pdf",
        },
        { label: "Moneysmart: dealing with debt collectors", href: "https://moneysmart.gov.au/managing-debt/dealing-with-debt-collectors" },
      ],
    },
    related: ["invoice-processing", "ai-outbound-calls", "workflow-automation"],
    metaTitle: "AI invoice collection for Xero and MYOB",
    metaDescription:
      "An AI agent chases overdue invoices politely, reads the replies and records promises to pay. You handle disputes and payment plans. Works with Xero.",
    updated: "2026-12-25",
  },
  {
    slug: "invoice-processing",
    group: "office",
    name: "Bills and receipts",
    note: "Read, coded and ready to approve",
    formLabel: "Bills and receipts",
    headline: "No more typing in supplier bills.",
    intro:
      "Bills arrive as PDFs, photos and links in emails. An agent collects them, reads every line, matches them to purchase orders and puts them in your accounts as drafts. Your bookkeeper checks and approves, and nobody retypes anything.",
    agent: "Collects bills and receipts, reads them, codes them and flags what doesn’t match.",
    you: "Approving payments and any change of bank details.",
    agentJobs: [
      "Pulls bills from email, photos and supplier portals",
      "Reads amounts, GST, dates and line items",
      "Matches bills to purchase orders and deliveries",
      "Flags duplicates, price rises and changed bank details",
    ],
    yourJobs: ["Approve bills for payment", "Ring the supplier when bank details change", "Fix the coding once, so it learns"],
    included: [
      {
        title: "Bank detail alarm",
        body: "Fake invoices with changed account numbers are a common scam. Any change stops the bill until a person has rung the supplier on a known number.",
      },
      { title: "Coding from your history", body: "It learns from how your bookkeeper has coded that supplier before." },
      { title: "Price watch", body: "“Flour is up 9% since March” is worth knowing before you pay." },
      { title: "A tidy record", body: "The original bill attached to every entry, for your accountant and the ATO." },
    ],
    worksWith: "Xero, MYOB, QuickBooks, Dext, Hubdoc, Gmail, Outlook and shared drives.",
    run: run("A changed bank account", "A bill that looks normal and isn’t.", [
      "06:00 Collects 23 bills from the inbox",
      "06:03 Drafts 21 in Xero, coded and matched to orders",
      "06:03 One is a duplicate from last week. Set aside",
      "06:04 One has new bank details. Payment blocked",
      "*09:20 Bookkeeper rings the supplier’s known number. They never changed it",
      "09:25 Marks the email as a scam and warns the team",
    ]),
    faqs: [
      {
        q: "Does this replace our bookkeeper?",
        a: "No. It takes away the typing. Someone who knows your business still checks and approves. BAS work has to be done by you or a registered BAS or tax agent.",
      },
      {
        q: "How accurate is it?",
        a: "Good on clear PDFs, less so on a crumpled thermal receipt. Anything it’s unsure of is marked, not guessed.",
      },
      { q: "Does it pay the bills?", a: "No. It prepares them. A person approves every payment in your bank or accounting system." },
    ],
    related: ["invoice-collection", "document-processing", "ai-reporting"],
    metaTitle: "AI bill and receipt processing for Xero",
    metaDescription:
      "An AI agent collects bills, reads and codes them, matches purchase orders and blocks changed bank details. Your bookkeeper approves.",
    updated: "2026-12-25",
  },
  {
    slug: "workflow-automation",
    inPlans: true,
    group: "office",
    name: "Workflow and CRM automation",
    note: "Your tools, finally talking to each other",
    formLabel: "Workflow and CRM automation",
    headline: "Stop copying things from one screen to another.",
    intro:
      "A job is won, so someone makes a folder, an invoice, a calendar entry and a welcome email. We connect the tools you already pay for so those steps happen once, in the right order, with a person asked only when it matters.",
    agent: "Moves information between your tools, fills the gaps and reports what failed.",
    you: "The order things happen in, and the exceptions.",
    agentJobs: [
      "Starts the next step when the last one is finished",
      "Keeps CRM records, stages and notes up to date",
      "Reads messy inputs, such as emails and PDFs, that ordinary automation can’t",
      "Tells someone when a step fails, and doesn’t fail silently",
    ],
    yourJobs: ["Show us how it’s done now", "Choose where it asks first", "Tell us when the process changes"],
    included: [
      { title: "A map of the job", body: "Every step on one page, including the ones people do from memory." },
      { title: "Plain automation first", body: "If a simple rule will do, we use one. It’s cheaper and it doesn’t have opinions." },
      { title: "Error alerts", body: "A message to a named person when something breaks, with a link to fix it." },
      { title: "Handover notes", body: "Written so another developer could take it over. You’re not locked in." },
    ],
    worksWith: "Zapier, Make, n8n, HubSpot, Salesforce, Pipedrive, Monday, Asana, Airtable, Xero, Slack and Teams.",
    run: run("A signed quote", "Seven bits of admin that used to take until Tuesday.", [
      "15:02 Customer signs the quote",
      "15:02 Creates the job, folder and deposit invoice",
      "15:03 Drafts a welcome email with the site checklist",
      "15:03 Finds a clash: the usual crew is booked that week",
      "*15:20 Operations manager picks another start date",
      "15:21 Books the crew, sends the email and updates the CRM",
    ]),
    faqs: [
      {
        q: "Do we need AI for this?",
        a: "Often only for one step. Most of the job is ordinary automation, which is reliable and cheap to run. AI earns its place where something has to be read or judged.",
      },
      {
        q: "What if we change software?",
        a: "We build so each tool can be swapped. You’ll have the map, so it’s clear what needs changing.",
      },
      {
        q: "How long does one workflow take?",
        a: "A small one is usually days, not months. We’ll give you a date and a price after mapping it.",
      },
    ],
    related: ["document-processing", "ai-agents", "managed-ai"],
    metaTitle: "Workflow and CRM automation in Brisbane",
    metaDescription:
      "We connect the tools you already use so jobs, invoices, folders and CRM records update themselves. Simple rules first, AI where it helps.",
    updated: "2026-12-25",
  },
  {
    slug: "document-processing",
    group: "office",
    name: "Document processing",
    note: "Forms, contracts and PDFs, read for you",
    formLabel: "Document processing",
    headline: "Read four hundred PDFs. Find the six that matter.",
    intro:
      "Contracts, applications, delivery dockets, inspection reports. An agent reads them, pulls out what you need, checks for what’s missing and shows you the page it came from.",
    agent: "Reads documents, pulls out the details and flags what’s missing or unusual.",
    you: "The judgement on every flagged item.",
    agentJobs: [
      "Sorts mixed scans and attachments into the right types",
      "Pulls names, dates, amounts and clauses into a table",
      "Checks each document against your list of must-haves",
      "Links every answer to the page and line it came from",
    ],
    yourJobs: ["Decide what counts as a problem", "Check the flagged ones", "Spot-check the rest"],
    included: [
      {
        title: "Tested on your own files",
        body: "We run a batch you’ve already done by hand and compare, so you know the error rate before you rely on it.",
      },
      { title: "Show-me links", body: "Click any figure and see it in the original." },
      { title: "Private by default", body: "Agreed storage, agreed access and an agreed date for deletion." },
      { title: "Straight into your system", body: "A spreadsheet, a database or the software you already use." },
    ],
    worksWith: "PDF, Word, scans, photos, SharePoint, Google Drive, Dropbox, and most practice and property systems.",
    run: run("Leases with a surprise in them", "A property manager checks a new portfolio before taking it on.", [
      "13:00 Receives 86 leases, some scanned sideways",
      "13:25 Builds a table: rent, end date, review clause, bond",
      "13:26 Four have already expired. Two have no bond recorded",
      "13:27 One has a clause capping rent increases",
      "*14:30 Property manager opens the seven flagged pages and confirms six",
      "14:31 Corrects the seventh and saves the table",
    ]),
    faqs: [
      { q: "Can it read handwriting?", a: "Reasonably well if a person could. Messy ones are marked for someone to check." },
      {
        q: "Is our data used to train AI?",
        a: "We use business AI services with training on your data switched off, and we’ll show you the setting.",
      },
      { q: "Is this legal advice?", a: "No. It finds and lists. What a clause means for you is a question for your lawyer." },
    ],
    related: ["ai-knowledge-base", "invoice-processing", "tender-writing"],
    metaTitle: "AI document processing and data extraction",
    metaDescription:
      "An AI agent reads contracts, forms and scans, pulls out the details and flags what’s missing, with a link to the exact page. You make the call.",
    updated: "2026-12-25",
  },
  {
    slug: "ai-knowledge-base",
    group: "office",
    name: "Company knowledge assistant",
    note: "Ask your own documents a question",
    formLabel: "Company knowledge assistant",
    headline: "Stop asking Sam. Ask the documents.",
    intro:
      "Every business has someone who knows where everything is. When they’re on leave, work stops. We put your policies, manuals and past jobs behind one search box that answers in plain words and shows its source.",
    agent: "Finds the answer in your documents, quotes it and links to the page.",
    you: "What goes in, who can see it and what’s out of date.",
    agentJobs: [
      "Answers questions from your manuals, policies and past jobs",
      "Shows the source, so people can check",
      "Says “I can’t find that” when it can’t",
      "Reports what people ask that nothing covers",
    ],
    yourJobs: ["Choose the documents", "Set who can see what", "Write down the answers that were only in someone’s head"],
    included: [
      {
        title: "A clean-out first",
        body: "Three versions of the leave policy means three answers. We sort that out before switching it on.",
      },
      { title: "Permissions that carry over", body: "If someone can’t open the file, they can’t get the answer from it either." },
      { title: "Where people already are", body: "In Teams, Slack or a web page on their phone." },
      { title: "A question log", body: "The best list of what to write down next." },
    ],
    worksWith: "SharePoint, Google Drive, Notion, Confluence, Dropbox, Teams and Slack.",
    run: run("How do we lock up on a public holiday?", "A new starter gets the answer without ringing the manager.", [
      "17:50 New starter asks how to close up on a public holiday",
      "17:50 Finds the closing checklist and the holiday alarm note",
      "17:50 Answers in five steps, with both links",
      "17:51 The alarm note is dated 2021. Marks it as possibly old",
      "*08:30 Manager confirms the new alarm steps and updates the note",
    ]),
    faqs: [
      {
        q: "Isn’t this just ChatGPT?",
        a: "The same kind of technology, pointed at your documents and your permissions. Plain ChatGPT doesn’t know your leave policy, and may invent one.",
      },
      {
        q: "Could staff see things they shouldn’t?",
        a: "Not if it’s set up properly, and that’s most of the work. It follows the permissions on the files, and we test it by trying to get at payroll.",
      },
      {
        q: "Our documents are a mess. Do we have to fix them first?",
        a: "Only the ones people use. We start with one team’s twenty most-needed documents.",
      },
    ],
    related: ["ai-chatbots", "document-processing", "ai-training"],
    metaTitle: "AI knowledge base for your company documents",
    metaDescription:
      "One search box over your policies, manuals and past jobs. Answers in plain words, shows the source and respects who’s allowed to see what.",
    updated: "2026-12-25",
  },
  {
    slug: "ai-recruitment",
    group: "office",
    name: "Recruitment admin",
    note: "Ads, sorting, scheduling and replies",
    formLabel: "Recruitment admin",
    headline: "Every applicant hears back.",
    intro:
      "You post a job and get 140 applications, 20 of them serious. An agent handles the reading, the sorting and the scheduling, and writes to everyone. It doesn’t decide who gets the job, and it doesn’t reject anyone on its own.",
    agent: "Reads applications against your must-haves, books interviews and drafts replies.",
    you: "Every shortlist, every rejection and every offer.",
    agentJobs: [
      "Drafts the job ad from a five-minute chat",
      "Checks applications against stated must-haves, such as licences",
      "Books interviews around everyone’s calendars",
      "Drafts a reply to every applicant",
    ],
    yourJobs: ["Set the must-haves before the ad goes up", "Read the shortlist and a sample of the rest", "Interview and choose"],
    included: [
      {
        title: "Must-haves only",
        body: "It checks facts such as licences, location and availability. It doesn’t score personality or guess at “fit”.",
      },
      { title: "Reasons shown", body: "Each result shows the line in the application it came from." },
      { title: "Fairness check", body: "We test it with matched applications to see if names, ages or gaps change the result." },
      { title: "Onboarding pack", body: "Contract draft, checklist and first-week plan once you’ve picked someone." },
    ],
    worksWith: "SEEK, Indeed, LinkedIn, Employment Hero, JobAdder, Gmail, Outlook and calendars.",
    run: run("A forklift driver by Monday", "One hundred and twelve applications, nine with the licence.", [
      "08:00 Reads 112 applications for three must-haves",
      "08:09 Nine meet all three. Eleven don’t mention a licence at all",
      "08:10 Drafts a question to the eleven",
      "*09:00 Warehouse manager reads the nine, picks five, sends the question",
      "09:02 Offers five interview times",
      "*16:00 Manager approves polite replies to the rest",
    ]),
    faqs: [
      {
        q: "Is AI screening biased?",
        a: "It can be, because it learns from people. That’s why it checks stated facts and doesn’t rank people, why we test it, and why a person makes each decision.",
      },
      {
        q: "Do we have to tell applicants?",
        a: "We’d tell them anyway. For businesses covered by the Privacy Act, privacy policies now have to explain when a computer program makes, or helps make, decisions like this.",
      },
      { q: "Are you a recruitment agency?", a: "No. You run the hiring. We take the admin out of it." },
    ],
    rules: {
      title: "Automated decisions and privacy",
      points: [
        "Since 10 December 2026, businesses covered by the Privacy Act must say in their privacy policy when a program makes, or substantially helps make, decisions that could significantly affect someone.",
        "Most businesses turning over $3 million or less are exempt, but not all of them. Health services are covered at any size.",
      ],
      sources: [
        {
          label: "OAIC: automated decision-making",
          href: "https://www.oaic.gov.au/news/media-centre/new-resources-on-transparency-for-use-of-ai-and-automated-decision-making",
        },
      ],
    },
    related: ["workflow-automation", "document-processing", "ai-training"],
    metaTitle: "AI recruitment admin and applicant sorting",
    metaDescription:
      "An AI agent checks applications against your must-haves, books interviews and drafts a reply to everyone. People make every hiring decision.",
    updated: "2026-12-25",
  },
  {
    slug: "tender-writing",
    group: "office",
    name: "Proposals and tenders",
    note: "First drafts from your past wins",
    formLabel: "Proposals and tenders",
    headline: "Start the tender at draft two.",
    intro:
      "The hard part of a tender is finding the good answer you wrote last time. An agent reads the request, lists everything it asks for, finds your best past answers and writes a first draft. You spend the week on winning, not on formatting.",
    agent: "Breaks down the request, finds past answers and drafts each section.",
    you: "Whether to bid, the price and the truth of every claim.",
    agentJobs: [
      "Lists every requirement, attachment and deadline",
      "Finds matching answers, projects and CVs from past bids",
      "Drafts each section to the word limit",
      "Checks the final version against the list, line by line",
    ],
    yourJobs: ["Decide if it’s worth bidding", "Set the price and the approach", "Check every claim and sign"],
    included: [
      { title: "Answer library", body: "Your past bids, sorted and searchable, with the winners marked." },
      { title: "Go or no-go sheet", body: "One page on whether you meet the must-haves, before you spend a week." },
      { title: "Gap list", body: "“They want ISO 27001 and we don’t have it” on day one, not the night before." },
      { title: "Quotes and proposals too", body: "The same approach for everyday quotes: site notes in, draft proposal out." },
    ],
    worksWith: "AusTender, QTenders, VendorPanel, Word, PDF, SharePoint, Google Docs and PandaDoc.",
    run: run("A council mowing contract", "Ninety pages of request, read before the first coffee.", [
      "07:00 Reads 94 pages and lists 41 requirements",
      "07:05 Thirty-eight met. Three need attention, one is insurance cover",
      "*08:30 Owner decides to bid and rings the broker",
      "08:35 Drafts 14 answers from three past bids",
      "*Wed 1 Operations manager rewrites two and checks every figure",
      "Thu 9 Final check: all 41 covered, one page over the limit",
    ]),
    faqs: [
      {
        q: "Can assessors tell it was written with AI?",
        a: "They can tell when an answer is generic. The drafts come from your own projects and numbers, and your people finish them. If the tender has rules about AI use, we follow them.",
      },
      { q: "Are our past bids kept private?", a: "Yes. Your library is yours and isn’t used for anyone else." },
      {
        q: "Will it help us win?",
        a: "It helps you bid on time, miss nothing and spend your effort on the parts that are scored. We can’t promise a win.",
      },
    ],
    related: ["document-processing", "ai-knowledge-base", "ai-agents"],
    metaTitle: "AI tender and proposal writing help",
    metaDescription:
      "An AI agent lists every tender requirement, finds your best past answers and drafts each section. You set the price and check every claim.",
    updated: "2026-12-25",
  },
  {
    slug: "ai-reporting",
    group: "office",
    name: "Reports and dashboards",
    note: "Monday’s numbers, explained",
    formLabel: "Reports and dashboards",
    headline: "The numbers, and what changed.",
    intro:
      "Someone spends every Monday pulling figures from five places into a spreadsheet nobody reads past row ten. An agent gathers them, checks they add up, and writes three sentences on what changed and what might be behind it.",
    agent: "Pulls the figures, checks them against each other and writes the summary.",
    you: "What the numbers mean, and what to do about it.",
    agentJobs: [
      "Pulls sales, ads, jobs and cash from the systems you use",
      "Checks totals against each other before anyone sees them",
      "Writes a short summary of what moved",
      "Answers follow-up questions: “Which suburb was that?”",
    ],
    yourJobs: ["Agree what each number means", "Read three sentences on Monday", "Decide what to do"],
    included: [
      { title: "One definition each", body: "If sales and accounts count a “customer” differently, we settle it first." },
      { title: "A dashboard you’ll open", body: "Five to eight numbers, not fifty." },
      { title: "Alerts", body: "A message when something moves outside its normal range, not a daily email you learn to ignore." },
      { title: "Shows its working", body: "Every figure clicks through to the records behind it." },
    ],
    worksWith: "Xero, MYOB, Shopify, HubSpot, Google Analytics, Google Ads, Meta, Power BI, Looker Studio and spreadsheets.",
    run: run("Sales are up. Cash isn’t.", "Three sentences that save a bad week.", [
      "06:00 Pulls last week from the store, ads and Xero",
      "06:02 Totals disagree by $1,140. Finds a refund counted twice",
      "06:04 Sales up 12%, but money in the bank is down 9%",
      "06:05 Finds why: two wholesale orders on 45-day terms",
      "*07:30 Owner asks for wholesale and retail to be shown separately",
      "07:31 Splits them from this week on",
    ]),
    faqs: [
      {
        q: "We already have dashboards.",
        a: "Then we’ll add the part that’s missing: checking the figures and saying what changed. You don’t need another set of charts.",
      },
      {
        q: "Can AI get the maths wrong?",
        a: "Language models can, so we don’t let them do sums. Ordinary code does the arithmetic. The AI writes the sentences about it.",
      },
      { q: "Who can see it?", a: "Whoever you choose, by page. Payroll and margins can stay with two people." },
    ],
    related: ["invoice-processing", "workflow-automation", "app-development"],
    metaTitle: "AI reporting and business dashboards",
    metaDescription:
      "An AI agent pulls your sales, ads, jobs and cash figures, checks they agree and explains what changed in three sentences every Monday.",
    updated: "2026-12-25",
  },
  {
    slug: "ai-executive-assistant",
    group: "office",
    name: "AI executive assistant",
    note: "Inbox, calendar and meeting notes",
    formLabel: "AI executive assistant",
    headline: "Start the day with a short list.",
    intro:
      "For owners who are also the bottleneck. An agent sorts the inbox, drafts the easy replies, prepares you for each meeting and turns what was said into tasks. You begin with ten things that need you, not two hundred that don’t.",
    agent: "Sorts mail, drafts replies, prepares briefs, writes up meetings and chases tasks.",
    you: "What gets sent, and what you say yes to.",
    agentJobs: [
      "Sorts overnight email into “needs you”, “drafted” and “for later”",
      "Writes a half-page brief before each meeting",
      "Turns meeting notes into tasks with names and dates",
      "Finds times, books rooms and moves clashes",
    ],
    yourJobs: ["Approve drafts, usually from your phone", "Tell it who always gets through", "Turn up"],
    included: [
      { title: "Your own rules", body: "The accountant, the school and your three biggest customers always get through." },
      { title: "Drafts, not sends", body: "Nothing leaves in your name until you’ve pressed the button." },
      { title: "Consent for recordings", body: "Meetings are only recorded when everyone has been told." },
      { title: "Narrow access", body: "It can read what it needs and can’t delete, forward or pay." },
    ],
    worksWith: "Gmail, Outlook, Google and Microsoft calendars, Teams, Zoom, Slack, Notion, Asana and Todoist.",
    run: run("7am, on the train", "An owner clears the inbox in six stops.", [
      "06:30 Sorts 87 emails: 9 need you, 21 drafted, 57 can wait",
      "06:34 Writes a brief for the 10am with the bank",
      "06:35 Notices the 2pm clashes with school pick-up. Suggests 1pm",
      "*07:10 Owner sends 19 drafts, rewrites two, agrees to 1pm",
      "07:11 Moves the meeting and tells everyone",
    ]),
    faqs: [
      {
        q: "Is it safe to give an AI my inbox?",
        a: "It’s a fair worry. Emails can contain instructions written to trick an AI. So it can’t send, forward, delete or pay by itself, and it treats what it reads as information and not as orders.",
      },
      {
        q: "Can’t I just use Copilot or Gemini?",
        a: "If you’re on Microsoft 365 or Google Workspace, try that first. We often start by setting those up properly, and only build what they can’t do.",
      },
      { q: "Does it replace my EA?", a: "No. Give it to your EA. They’ll get more out of it than you will." },
    ],
    related: ["ai-agents", "workflow-automation", "ai-training"],
    metaTitle: "AI executive assistant for business owners",
    metaDescription:
      "An AI agent that sorts your inbox, drafts replies, briefs you before meetings and turns notes into tasks. Nothing is sent until you approve it.",
    updated: "2026-12-25",
  },
];
