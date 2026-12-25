import { run, type Service } from "./types";

export const advise: Service[] = [
  {
    slug: "ai-consulting",
    group: "advise",
    name: "AI consulting and audits",
    note: "What to automate first, and what to leave",
    formLabel: "AI consulting",
    headline: "Find out what’s worth automating.",
    intro:
      "Most AI projects fail before they start, by picking the wrong job. We spend time with the people who do the work, count the hours, and give you a short list in order: do this, wait on that, don’t touch this one.",
    agent: "Times the steps, reads the process documents and works out the costs.",
    you: "Where the business is going, and what stays human.",
    agentJobs: [
      "Goes through tickets, emails and logs to count how often things happen",
      "Works out what each job costs you today",
      "Checks which of your tools can already do it",
      "Drafts the plan with costs, risks and order",
    ],
    yourJobs: ["Give us time with the people who do the work", "Say what you’d never automate", "Choose where to start"],
    included: [
      { title: "Interviews", body: "With the people who do the job, not only the people who manage it." },
      { title: "A ranked list", body: "Each job with hours saved, cost to build, cost to run and what could go wrong." },
      { title: "Risk and privacy review", body: "Where your data goes, who can see it, and which decisions need a person." },
      { title: "An AI policy people will read", body: "Two pages: what staff can use, what they can’t paste into it, and who to ask." },
    ],
    worksWith: "Whatever you already run. We check what your current software can do before suggesting anything new.",
    run: run("Where do the hours go?", "An accounting practice looks at one ordinary fortnight.", [
      "Mon 9 Reads two weeks of tickets, emails and timesheets",
      "Tue 9 Finds 31 hours spent asking clients for missing documents",
      "Wed 9 Prices three options, one of them free in software they own",
      "*Thu 9 Partners choose the free one, and drop the flashy one",
      "Fri 9 Writes the plan with dates and a way to tell if it worked",
    ]),
    faqs: [
      {
        q: "Can you tell us it’s not worth it?",
        a: "Yes, and we do. If a job takes someone an hour a week, automating it will rarely pay for itself.",
      },
      { q: "Do we have to use you for the build?", a: "No. The plan is yours. It’s written so anyone competent could follow it." },
      {
        q: "Can you be our AI lead part-time?",
        a: "Yes. Some businesses want someone a day or two a month to set direction, check vendors’ claims and keep projects honest, without hiring a full-time head of AI.",
      },
      {
        q: "Do the new privacy rules affect us?",
        a: "If you’re covered by the Privacy Act and use software to make or support decisions that seriously affect people, yes. Since 10 December 2026 your privacy policy has to say so. We check this as part of the audit.",
      },
    ],
    rules: {
      title: "Automated decisions and your privacy policy",
      points: [
        "From 10 December 2026, privacy policies must describe decisions made, or substantially supported, by computer programs that could significantly affect someone.",
        "It applies to organisations covered by the Privacy Act. Most businesses turning over $3 million or less aren’t, with exceptions such as health services.",
      ],
      sources: [
        {
          label: "OAIC: automated decision-making",
          href: "https://www.oaic.gov.au/news/media-centre/new-resources-on-transparency-for-use-of-ai-and-automated-decision-making",
        },
      ],
    },
    related: ["ai-training", "workflow-automation", "ai-agents"],
    metaTitle: "AI consulting and audits in Brisbane",
    metaDescription:
      "We find the jobs worth automating, cost them and put them in order, including the ones to leave alone. Privacy and risk review included.",
    updated: "2026-12-25",
  },
  {
    slug: "ai-training",
    group: "advise",
    name: "AI training for teams",
    note: "Hands-on, using your own work",
    formLabel: "AI training",
    headline: "Teach the team. On their own work.",
    intro:
      "Half your staff are already using AI, some of them with customer data in it. We run practical sessions where people bring a real task and leave with it done, and everyone knows what’s safe to paste and what isn’t.",
    agent: "Builds exercises from your documents and helps people practise between sessions.",
    you: "Which tools are allowed, and what good work looks like.",
    agentJobs: [
      "Turns your real tasks into exercises with private details removed",
      "Gives feedback on people’s attempts",
      "Keeps a shared library of prompts that worked",
      "Reports which skills need another go",
    ],
    yourJobs: ["Choose the teams", "Let people bring real problems", "Back the rules you set"],
    included: [
      { title: "Sessions by role", body: "Sales, admin, marketing and managers have different jobs, so they get different sessions." },
      { title: "Checking the output", body: "How to spot a made-up fact, a wrong number or a source that doesn’t exist." },
      { title: "Safe use", body: "What never goes into an AI tool, explained with examples from your business." },
      { title: "Follow-up", body: "A check-in a month later to see what stuck." },
    ],
    worksWith: "ChatGPT, Claude, Gemini, Microsoft Copilot, and whichever tools you’ve approved.",
    run: run("An afternoon with the admin team", "Eight people, eight real tasks.", [
      "09:00 Removes names and prices from eight real documents",
      "13:00 Hands each person their own task as an exercise",
      "*13:20 Payroll officer spots a made-up award rate in the draft",
      "13:25 Turns that into the lesson: always check rates at the source",
      "*15:45 Team agrees on six rules and pins them up",
      "16:00 Saves the eight prompts that worked",
    ]),
    faqs: [
      { q: "Is it for technical people?", a: "No. If they can write an email, they can do this." },
      { q: "In person or online?", a: "In person around Brisbane, online anywhere in Australia. In person is better for the first one." },
      {
        q: "Which AI tool should we use?",
        a: "Usually the one that comes with the email system you already pay for. We’ll compare it with the others on your own tasks.",
      },
    ],
    related: ["ai-consulting", "ai-knowledge-base", "ai-executive-assistant"],
    metaTitle: "AI training for staff in Brisbane and online",
    metaDescription:
      "Practical AI training using your team’s own tasks. How to get useful work out of it, how to catch its mistakes and what never to paste in.",
    updated: "2026-12-25",
  },
  {
    slug: "managed-ai",
    group: "advise",
    name: "AI care and monitoring",
    note: "Keeping agents working after launch",
    formLabel: "AI care and monitoring",
    headline: "Agents need a manager too.",
    intro:
      "Models get replaced, prices change, a supplier moves a button and something quietly stops. We watch the agents we build, and ones others built, test them against known answers and fix them before your customers notice.",
    agent: "Runs the same tests every night and raises a hand when an answer changes.",
    you: "When to switch models, and when to turn something off.",
    agentJobs: [
      "Tests each agent against questions with known answers",
      "Watches running costs, speed and failed steps",
      "Samples real work for a person to mark",
      "Tries new models on your tasks before anyone switches",
    ],
    yourJobs: ["Read the monthly page", "Mark a small sample of work", "Approve model changes"],
    included: [
      { title: "A test set", body: "Real cases with the right answers, built with your team. It’s the most useful thing you’ll own." },
      { title: "Cost watch", body: "What each job costs to run, with an alert before the bill surprises you." },
      { title: "Model changes", body: "When a better or cheaper model comes out, we show you the difference on your own work." },
      { title: "An off switch", body: "One place to stop any agent, and a written way to do the job by hand until it’s back." },
    ],
    worksWith: "Agents built on OpenAI, Anthropic, Google and open models, plus Zapier, Make, n8n and custom code.",
    run: run("A new model, tested before breakfast", "Newer isn’t always better at your job.", [
      "02:00 New model released. Runs it on 120 of your past cases",
      "02:40 Cheaper by a third, better on 9, worse on 4",
      "02:41 The four are all refunds. Pulls them out side by side",
      "*09:15 Support lead agrees: switch everything except refunds",
      "09:20 Switches, and keeps both under watch for a week",
    ]),
    faqs: [
      {
        q: "Can you look after something you didn’t build?",
        a: "Usually. We look it over first and tell you honestly if it’s cheaper to fix or to rebuild.",
      },
      {
        q: "Do agents get worse over time?",
        a: "The agent doesn’t age, but what’s around it changes: your prices, your products, the software it’s connected to, and the model itself. Without tests you find out from a customer.",
      },
      { q: "Can we do this ourselves?", a: "Yes. We can set up the tests and train someone on your team to run them." },
    ],
    related: ["ai-agents", "ai-consulting", "workflow-automation"],
    metaTitle: "AI agent monitoring and maintenance",
    metaDescription:
      "We test your AI agents against known answers, watch the running costs and try new models on your work before you switch. For agents anyone built.",
    updated: "2026-12-25",
  },
  {
    slug: "competitor-research",
    group: "advise",
    name: "Competitor and market research",
    note: "Prices, offers and moves, weekly",
    formLabel: "Competitor and market research",
    headline: "Know what changed next door.",
    intro:
      "You look at competitors’ sites when you’re worried, which is usually too late. An agent looks every week, compares it with last week, and tells you only what’s different and why it might matter.",
    agent: "Checks competitors’ prices, offers, ads and job ads, and reports what changed.",
    you: "Which moves matter, and what to do about them.",
    agentJobs: [
      "Checks public prices, products and offers on a schedule",
      "Reads new reviews to see what their customers complain about",
      "Watches job ads, tenders and announcements for hints",
      "Writes one page a week, with a link for every claim",
    ],
    yourJobs: ["Name the competitors who matter", "Say what you’d act on", "Decide whether to respond"],
    included: [
      { title: "Only what changed", body: "No forty-page report. If nothing happened, it says so in one line." },
      { title: "A source for everything", body: "Every point links to the page it came from, with the date it was seen." },
      { title: "Public information only", body: "No fake accounts, no logins we shouldn’t have, no pretending to be a customer." },
      { title: "One-off deep dives", body: "Entering a new market or launching something? We’ll do a full study and check it by hand." },
    ],
    worksWith: "Public websites, Google and Meta ad libraries, review sites, job boards, AusTender, Slack, Teams and email.",
    run: run("A quiet price rise", "A gym owner hears about it before the members do.", [
      "Mon 6 Checks 7 local gyms’ sites, ads and reviews",
      "Mon 6 One has raised its weekly price by $4 and hidden the old one",
      "Mon 6 Nine new reviews there mention it. Links to each",
      "Mon 6 Drafts two options: hold and say so, or do nothing",
      "*Mon 9 Owner holds the price and approves one post about it",
    ]),
    faqs: [
      {
        q: "Is it legal to monitor competitors’ websites?",
        a: "Reading public pages is ordinary research. How you collect it matters, so we respect site terms, take only what we need and keep away from personal information.",
      },
      {
        q: "Can we do this with ChatGPT?",
        a: "For a single question, yes. What it won’t do by itself is remember last week, check the same things every time and keep the proof.",
      },
      { q: "Should we match every price change?", a: "Usually not. The point is to choose, instead of finding out from a customer." },
    ],
    related: ["ai-consulting", "ai-reporting", "ai-search-visibility"],
    metaTitle: "AI competitor and market research",
    metaDescription:
      "An AI agent checks your competitors’ prices, offers, ads and reviews every week and reports only what changed, with a source for every claim.",
    updated: "2026-12-25",
  },
];
