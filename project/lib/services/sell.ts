import { run, type Service } from "./types";

export const sell: Service[] = [
  {
    slug: "ai-voice-receptionist",
    group: "sell",
    name: "AI voice receptionist",
    note: "Answers the phone when you can’t",
    formLabel: "AI voice receptionist",
    headline: "Someone always picks up.",
    intro:
      "An AI receptionist answers your business phone in a natural voice, day or night. It handles the common questions, books the job into your calendar and texts you a summary. If a call is urgent or odd, it puts it through to a person.",
    agent: "Answers every call, takes the details, books a time and texts you the summary.",
    you: "What it may promise, and every call it isn’t sure about.",
    agentJobs: [
      "Answers calls after hours, at lunch or when every line is busy",
      "Handles common questions: prices, areas, opening times",
      "Books into your real calendar and sends a confirmation",
      "Puts urgent callers through to whoever is on call",
    ],
    yourJobs: ["Write the list of things it must never say", "Take the calls it passes on", "Read the summaries and correct it"],
    included: [
      { title: "Your number stays", body: "Calls forward to the receptionist when you choose: after four rings, after hours, or always." },
      { title: "An honest greeting", body: "It says it’s an AI assistant and that the call is recorded, if it is." },
      { title: "A way out", body: "“Can I speak to a person?” works every time. It transfers the call or takes a message." },
      {
        title: "Tested on hard calls",
        body: "Accents, bad lines, dogs barking and people who change their mind. We ring it ourselves before your customers do.",
      },
    ],
    worksWith:
      "Your existing number, Google and Microsoft calendars, ServiceM8, simPRO, Tradify, Cliniko, HubSpot and most booking systems.",
    run: run("A burst pipe at 9:40pm", "An after-hours call to a plumber, answered on the second ring.", [
      "21:40 Answers, says it’s an AI assistant, asks what’s happened",
      "21:41 Caller has water coming through a ceiling. Marked urgent",
      "21:41 Tells them how to find the water meter and turn it off",
      "21:42 Rings the on-call plumber with the address and the details",
      "*21:43 Plumber takes the call and says 40 minutes",
      "21:44 Texts the caller the plumber’s name and arrival time",
    ]),
    faqs: [
      {
        q: "How much does an AI receptionist cost in Australia?",
        a: "In late 2026, published prices run from about $50 to $500 a month for ready-made services, and some charge $500 to $2,500 to set up. Our set-up is $249 for a demo, $1,999 for one line and $10,000 for several, including GST. Call charges are extra, paid to the phone provider.",
      },
      {
        q: "Does it sound like a robot?",
        a: "Much less than it used to. Most callers are fine with it if it’s quick and useful. We still have it say what it is at the start.",
      },
      {
        q: "What if it gets something wrong?",
        a: "It can only offer times that are free and prices you’ve given it. For anything else it takes a message. You can read or listen to every call.",
      },
      {
        q: "Can it replace our receptionist?",
        a: "We’d start with the calls nobody is answering now. That’s where the money is, and it gives your team fewer interruptions.",
      },
    ],
    rules: {
      title: "Recording calls in Australia",
      points: [
        "Recording laws differ by state, and you often can’t tell where a caller is.",
        "The safe approach is to tell every caller at the start and give them another option.",
        "If the receptionist collects health or other sensitive details, stricter privacy rules apply. We leave those questions to people unless there’s a good reason.",
      ],
      sources: [
        {
          label: "OAIC: Australian Privacy Principles guidelines",
          href: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines",
        },
      ],
    },
    related: ["lead-management", "ai-chatbots", "ai-outbound-calls"],
    compare: {
      title: "Voicemail, a person or an AI?",
      note: "For a handful of calls a week, a human answering service can cost less. Here’s [what each one costs](/blog/ai-receptionist-cost-australia).",
      caption: "Voicemail, an answering service and an AI receptionist compared",
      head: ["", "Voicemail", "Answering service", "AI receptionist"],
      rows: [
        ["At 2am", "Records a message", "Answers, if you pay for after hours", "Answers"],
        ["Common questions", "Can’t help", "Reads from your script", "Answers from facts you’ve approved"],
        ["Bookings", "No", "Some do", "Straight into your calendar"],
        ["Urgent calls", "Wait until you listen", "Passed on by a person", "Put through to whoever is on call"],
        ["How you pay", "Usually part of your phone plan", "Monthly, plus a charge for each call", "Set-up once, then call charges"],
        ["Best for", "A few calls that can wait", "Callers who need a person every time", "Lots of calls, or calls after hours"],
      ],
    },
    extra: {
      title: "Who it suits",
      points: [
        {
          title: "Tradies",
          body: "You’re under a house and the phone’s in the ute. It takes the address and the problem, books the visit, and rings you only if water is coming through the ceiling.",
        },
        {
          title: "Clinics",
          body: "It books, moves and cancels appointments while the front desk looks after the person standing there. Questions about symptoms or results go to your team.",
        },
        {
          title: "Law firms",
          body: "It takes the name, the matter and the best time to call, and gives no advice. More on [AI for law firms](/industries/law-firms).",
        },
      ],
    },
    more: [
      "Comparing quotes? Read [what an AI receptionist costs in Australia](/blog/ai-receptionist-cost-australia).",
      "Run a practice? See [AI automation for law firms](/industries/law-firms).",
      "On the tools all day? Read [AI receptionists for tradies](/blog/ai-receptionist-for-tradies).",
      "Only need messages taken? Compare [an AI answering service and an AI receptionist](/blog/ai-answering-service-vs-ai-receptionist).",
      "Calls at night? Read [after-hours answering in Australia](/blog/after-hours-answering-service-australia).",
    ],
    updated: "2026-12-25",
  },
  {
    slug: "ai-outbound-calls",
    group: "sell",
    name: "AI outbound calls",
    note: "Confirmations, reminders and call-backs",
    formLabel: "AI outbound calls",
    headline: "The calls nobody has time to make.",
    intro:
      "Confirming tomorrow’s bookings. Ringing back a web enquiry within a minute. Asking last year’s customers if they’re due for a service. An AI agent makes the call, has a short conversation and tells you what happened.",
    agent: "Calls people who are expecting to hear from you, and writes up each conversation.",
    you: "Who gets called, the script and what happens next.",
    agentJobs: [
      "Rings new web enquiries within a minute or two",
      "Confirms bookings and refills the gaps when someone cancels",
      "Reminds past customers when a service is due",
      "Passes interested people to your team while they’re still on the line",
    ],
    yourJobs: ["Approve the list and where it came from", "Approve the script", "Take the warm calls"],
    included: [
      {
        title: "List check",
        body: "Where each number came from, whether they agreed to calls, and a wash against the Do Not Call Register where it applies.",
      },
      { title: "Short scripts", body: "It says who it is, that it’s an AI, and why it’s calling, in the first ten seconds." },
      { title: "One ask to stop", body: "Anyone who says stop is taken off the list on the spot, everywhere." },
      { title: "Outcome notes", body: "Booked, call back, wrong number, not interested. Straight into your CRM." },
    ],
    worksWith: "HubSpot, Salesforce, GoHighLevel, ServiceM8, Cliniko, most booking systems and Australian phone numbers.",
    run: run("Tomorrow’s bookings", "A dental clinic fills two gaps before closing time.", [
      "14:00 Calls 22 patients booked for tomorrow",
      "14:25 Seventeen confirm, three don’t answer, two need to move",
      "14:26 Texts the three, offers the two new times",
      "14:30 Finds four people on the waitlist who fit the gaps",
      "*14:35 Front desk approves calling the waitlist",
      "14:41 Both gaps filled",
    ]),
    faqs: [
      {
        q: "Do you do AI cold calling?",
        a: "Not to consumers. In Australia, sales calls using an AI voice are treated as telemarketing, with rules on consent, hours and the Do Not Call Register. We build calls to people who know you or asked to hear from you.",
      },
      {
        q: "What about calling other businesses?",
        a: "Sometimes it makes sense. We’d usually have AI do the research and the write-up, and a person make the call. It works better and annoys fewer people.",
      },
      { q: "Can people tell it’s an AI?", a: "Yes, because it says so." },
    ],
    rules: {
      title: "AI voices and telemarketing",
      points: [
        "The ACMA treats commercial calls that use pre-recorded or AI voices as telemarketing calls.",
        "Calls a customer asked for, and calls about appointments, faults or recalls, generally aren’t.",
        "The current telemarketing standard is being remade before it expires on 1 April 2027, so the details may change.",
      ],
      sources: [
        {
          label: "ACMA: telemarketing standard consultation",
          href: "https://www.acma.gov.au/consultations/2026-12/proposal-remake-telemarketing-industry-standard",
        },
      ],
    },
    related: ["ai-voice-receptionist", "database-reactivation", "lead-management"],
    more: ["Need someone to answer the phone as well? Read [what an AI receptionist costs](/blog/ai-receptionist-cost-australia)."],
    updated: "2026-12-25",
  },
  {
    slug: "ai-chatbots",
    group: "sell",
    name: "AI chatbots",
    note: "Website, WhatsApp and Messenger chat",
    formLabel: "AI chatbot",
    headline: "A chatbot that knows when to get a person.",
    intro:
      "The old kind made people click through menus until they gave up. This one reads your site, policies and price list, answers in plain words, and hands over to your team, with the whole conversation, when it should.",
    agent: "Answers from your own documents, takes details, books and quotes within your limits.",
    you: "What it’s allowed to know, say and offer.",
    agentJobs: [
      "Answers questions using only the information you’ve approved",
      "Asks the few questions you need to quote or book",
      "Hands over to a person with the full history",
      "Lists the questions it couldn’t answer, so you can fix the gap",
    ],
    yourJobs: ["Approve the source material", "Set limits on discounts and promises", "Jump into any chat you like"],
    included: [
      { title: "Source-only answers", body: "If the answer isn’t in your material, it says so and offers a person. It doesn’t guess." },
      { title: "Your tone", body: "Tested against how your best staff write." },
      { title: "Several channels, one brain", body: "The same answers on your website, WhatsApp, Instagram and Messenger." },
      { title: "A trick-question test", body: "We try to make it promise a free car before anyone else does." },
    ],
    worksWith: "Any website, WhatsApp Business, Messenger, Instagram, Shopify, HubSpot, Intercom and Zendesk.",
    run: run("“Do you fit out vans?”", "A question a menu-style bot would have fumbled.", [
      "11:02 Visitor asks if you fit out vans, and what it costs",
      "11:02 Finds the van page and the price range. Answers with both",
      "11:03 Asks for the van model and what they carry",
      "11:05 Visitor wants a fridge fitted. That isn’t in the material",
      "11:05 Says a person will confirm the fridge, and takes a number",
      "*11:20 Workshop manager replies: yes, and here’s a photo of the last one",
    ]),
    faqs: [
      {
        q: "Will it make things up?",
        a: "That’s the main risk with these, so we build against it. It answers from your approved material, shows where the answer came from, and passes on what it can’t find.",
      },
      {
        q: "Who’s responsible for what it says?",
        a: "You are, the same as for anything else on your website. That’s why it has limits on prices and promises.",
      },
      {
        q: "Do we need one at all?",
        a: "If you get fewer than a few enquiries a day, a good FAQ page and a fast reply might do more. We’ll tell you.",
      },
    ],
    related: ["ai-customer-support", "ai-voice-receptionist", "ai-knowledge-base"],
    more: ["Been annoyed by one yourself? Read [what works in a small business chatbot](/blog/ai-chatbot-for-small-business-australia)."],
    updated: "2026-12-25",
  },
  {
    slug: "ai-customer-support",
    group: "sell",
    name: "Customer support",
    note: "Email and tickets, drafted and sorted",
    formLabel: "Customer support",
    headline: "The support inbox, answered by lunch.",
    intro:
      "Most support emails need two minutes of looking up and one minute of writing. An agent does the looking up: the order, the policy, the last three emails. Your team gets a finished draft and spends its time on people who need it.",
    agent: "Reads each ticket, finds the order and the policy, and drafts the reply.",
    you: "Refunds, complaints and anyone who’s upset.",
    agentJobs: [
      "Sorts tickets by topic, urgency and mood",
      "Looks up orders, bookings and account history",
      "Drafts replies that quote the right policy",
      "Spots patterns, such as nine complaints about one batch",
    ],
    yourJobs: ["Approve or edit drafts", "Decide on refunds and exceptions", "Choose which topics it can answer alone"],
    included: [
      { title: "Learning from your best replies", body: "We start from tickets your team handled well." },
      { title: "Limits in dollars", body: "Such as: replacements under $30 are fine, refunds always need a person." },
      { title: "Upset-customer rule", body: "Anyone angry, unwell or in trouble goes to a person first, with no automatic reply." },
      { title: "Weekly pattern report", body: "What people keep asking, and what you could fix so they stop." },
    ],
    worksWith: "Zendesk, Gorgias, Freshdesk, Help Scout, Intercom, Gmail, Outlook and Shopify.",
    run: run("Nine emails about one zip", "The ninth broken zip turns out to be a pattern.", [
      "08:00 Sorts 61 overnight tickets and drafts 48 replies",
      "08:04 Flags nine about a broken zip, all from the same batch",
      "08:05 Holds those nine and drafts one plan for all of them",
      "*08:40 Support lead sends 45 drafts and edits three",
      "*08:50 Owner approves free replacements for the batch",
      "08:51 Replies to all nine and adds a note for the supplier",
    ]),
    faqs: [
      {
        q: "Will customers get automatic replies?",
        a: "Only on topics you’ve switched on. At the start everything is a draft. Most teams let “where’s my order” go first.",
      },
      {
        q: "How is this different from a chatbot?",
        a: "A chatbot talks to people live on your site. This works behind your team, in the inbox you already use. Plenty of businesses want both, sharing the same information.",
      },
      { q: "Do we have to change helpdesk?", a: "Almost never. The drafts appear in the one you have." },
    ],
    related: ["ai-chatbots", "ai-knowledge-base", "review-management"],
    more: [
      "Thinking about website chat? Read [what works in a small business chatbot](/blog/ai-chatbot-for-small-business-australia).",
      "Phones ringing at night too? Read [after-hours answering in Australia](/blog/after-hours-answering-service-australia).",
      "Run a shop? See [AI automation for online stores](/industries/online-stores).",
    ],
    updated: "2026-12-25",
  },
  {
    slug: "ai-sales-outreach",
    group: "sell",
    name: "Sales outreach",
    note: "Research and first messages, B2B",
    formLabel: "Sales outreach",
    headline: "Ten good emails beat a thousand bad ones.",
    intro:
      "AI made it easy to send terrible outreach at scale, so people stopped reading. We use it the other way: to do an hour’s research on each company, and to help you send fewer, better messages.",
    agent: "Finds companies that fit, works out why now, and drafts a short message to each.",
    you: "Who to approach, and every first message.",
    agentJobs: [
      "Builds a list from your description of a good customer",
      "Looks for a reason to write: a new site, a job ad, a tender win",
      "Drafts a short email or LinkedIn message for each person",
      "Reminds you to follow up, and stops when someone replies",
    ],
    yourJobs: ["Describe your best customers", "Approve, edit or drop each message", "Have the conversation"],
    included: [
      { title: "Target list", body: "Named companies and roles, with the reason each one is there." },
      {
        title: "Sending set-up",
        body: "Separate addresses, proper records and low volumes, so your main email stays out of spam folders.",
      },
      { title: "Spam Act check", body: "Who you can email, what every message has to include and how people opt out." },
      { title: "Reply handling", body: "Interested, not now, wrong person. Sorted, with a draft answer ready." },
    ],
    worksWith: "LinkedIn, Gmail, Outlook, HubSpot, Pipedrive, Apollo and Clay.",
    run: run("Eight cafes opening soon", "A coffee machine supplier hears about openings before they happen.", [
      "07:30 Checks new leases, job ads and council notices",
      "07:44 Finds 11 cafes likely to open within three months",
      "07:58 Drafts 11 emails, each mentioning the actual site",
      "*09:10 Sales rep drops three existing customers, sends eight",
      "09:11 Sets one follow-up each for next Thursday",
    ]),
    faqs: [
      {
        q: "Is cold email legal in Australia?",
        a: "Sometimes. The Spam Act needs consent, which can be inferred when a person’s work address is published and your message is relevant to their job. Every message must say who you are and have a working unsubscribe. We check each list against that.",
      },
      {
        q: "Can it run on its own?",
        a: "It could. We don’t recommend it for first messages. One wrong name to the wrong person costs more than the time you’d save.",
      },
      { q: "How many a day?", a: "Usually 10 to 30. Enough to learn from, few enough to read." },
    ],
    rules: {
      title: "What every message needs",
      points: ["Consent, either given or fairly inferred.", "Your business name and how to contact you.", "An unsubscribe that works."],
      sources: [{ label: "ACMA: avoid sending spam", href: "https://www.acma.gov.au/avoid-sending-spam" }],
    },
    related: ["lead-management", "database-reactivation", "ai-agents"],
    updated: "2026-12-25",
  },
  {
    slug: "database-reactivation",
    group: "sell",
    name: "Database reactivation",
    note: "Old leads and past customers, revisited",
    formLabel: "Database reactivation",
    headline: "Your next customer is in last year’s list.",
    intro:
      "Quotes that went quiet. Customers who meant to come back. Most businesses have hundreds of them and never write. An agent goes through the list, works out who’s worth contacting and drafts a message that remembers what they asked for.",
    agent: "Cleans the list, reads the history and drafts a message for each group.",
    you: "Who gets contacted, and the offer.",
    agentJobs: [
      "Removes duplicates, dead addresses and anyone who opted out",
      "Reads old quotes and notes to see what each person wanted",
      "Groups people by what would bring them back",
      "Drafts email or SMS, and books the ones who reply",
    ],
    yourJobs: ["Export the list", "Approve the groups and the offer", "Call the ones who say yes"],
    included: [
      { title: "Permission check", body: "Who you can still contact, and who to leave alone." },
      { title: "Small first batch", body: "Fifty people, then we read the replies before sending any more." },
      { title: "Replies answered", body: "Nothing kills a campaign faster than ignoring the people it worked on." },
      { title: "A cleaner CRM", body: "The list you end up with is more useful than the one you started with." },
    ],
    worksWith: "HubSpot, ActiveCampaign, Mailchimp, Klaviyo, GoHighLevel, Xero contacts and plain spreadsheets.",
    run: run("Quotes from last winter", "A solar installer goes back to people who asked and never decided.", [
      "10:00 Reads 640 old quotes. 212 were never followed up",
      "10:15 Removes 31 who opted out or already bought",
      "10:20 Groups the rest by reason: price, timing, no answer",
      "10:30 Drafts a message for each group about what’s changed since",
      "*11:15 Owner approves the first 50 and drops the discount",
      "11:16 Sends 50 and waits for replies before the next batch",
    ]),
    faqs: [
      {
        q: "Can I text people who enquired two years ago?",
        a: "It depends on what they agreed to and how old it is. Consent goes stale. We check first, and leave out anyone it’s doubtful for.",
      },
      {
        q: "My texts used to show our business name. Will they still?",
        a: "Only if the name is registered. Since 1 July 2026, texts from an unregistered name show as “Unverified” in Australia. We’ll check yours and help you register it.",
      },
      {
        q: "What results should we expect?",
        a: "We won’t quote a rate, because it depends on how old the list is and why people went quiet. The first 50 will tell us more than any average.",
      },
    ],
    rules: {
      title: "The SMS name register",
      points: [
        "Since 1 July 2026, business names shown on texts have to be on the ACMA’s SMS Sender ID Register.",
        "Texts from unregistered names have the name replaced with “Unverified”.",
        "Texts sent from an ordinary phone number aren’t directly affected.",
      ],
      sources: [
        {
          label: "ACMA: SMS changes from 1 July",
          href: "https://www.acma.gov.au/articles/2026-06/some-text-messages-look-different-1-july",
        },
      ],
    },
    related: ["lead-management", "ai-outbound-calls", "ai-sales-outreach"],
    updated: "2026-12-25",
  },
  {
    slug: "review-management",
    group: "sell",
    name: "Review management",
    note: "More Google reviews, answered properly",
    formLabel: "Review management",
    headline: "Ask every customer. Answer every review.",
    intro:
      "People read your reviews before they ring you. An agent asks each customer at the right moment, watches every site you’re listed on, and drafts a reply to each review. Bad ones reach you first, with the facts.",
    agent: "Asks for reviews after each job, watches for new ones and drafts the replies.",
    you: "Every reply to an unhappy customer.",
    agentJobs: [
      "Sends one polite request after the job, and one reminder",
      "Watches Google, Facebook and industry sites for new reviews",
      "Drafts replies that mention the job, not a stock line",
      "Sums up what people praise and complain about each month",
    ],
    yourJobs: ["Approve replies", "Ring the unhappy ones", "Fix what keeps coming up"],
    included: [
      { title: "Right moment", body: "Triggered by the paid invoice or the finished job, not a mass email in June." },
      { title: "Everyone gets asked", body: "Asking only the happy ones can mislead people, and Google doesn’t allow it." },
      { title: "Facts with the bad news", body: "A one-star review arrives with the job history and who was on site." },
      { title: "Google Business Profile", body: "Hours, services and photos kept up to date while we’re there." },
    ],
    worksWith: "Google Business Profile, Facebook, ProductReview.com.au, Tripadvisor, Xero, ServiceM8 and Shopify.",
    run: run("A two-star review on a Sunday", "The owner sees it with the facts attached, before replying angry.", [
      "16:12 New two-star review: “late, and left a mess”",
      "16:12 Finds the job. The crew arrived 50 minutes late, and a text was sent",
      "16:13 Drafts a reply that owns the mess and offers to fix it",
      "*17:05 Owner rings the customer, then edits and posts the reply",
      "17:06 Adds “clean-up photo” to the crew’s finish checklist, as a draft",
    ]),
    faqs: [
      {
        q: "Can you get bad reviews removed?",
        a: "Only the ones that break the site’s rules, such as fakes or abuse. We’ll report those. For fair ones, a good reply does more than a removal.",
      },
      {
        q: "Can we offer a discount for a review?",
        a: "Google doesn’t allow it, and the ACCC warns that incentives can make reviews misleading. Asking everyone, nicely, is enough.",
      },
      { q: "Will you write reviews for us?", a: "No. Fake reviews are against the law." },
    ],
    rules: {
      title: "Fake reviews are illegal",
      points: [
        "The ACCC says a business can’t create fake or misleading reviews, or arrange for others to.",
        "Its 2023 sweep found concerning conduct at 37% of the 137 businesses it checked.",
      ],
      sources: [
        {
          label: "ACCC: online reviews",
          href: "https://www.accc.gov.au/business/advertising-and-promotions/online-product-and-service-reviews",
        },
      ],
    },
    related: ["ai-search-visibility", "ai-customer-support", "social-media-content"],
    updated: "2026-12-25",
  },
];
