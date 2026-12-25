/**
 * Worked examples. Every name, time and dollar figure here is made up to show
 * how a run goes, and pages that use this file must say so.
 */
export type Step = { who: "agent" | "you"; time: string; text: string };

export type Example = {
  id: string;
  title: string;
  service: string;
  summary: string;
  steps: Step[];
};

export const examples: Example[] = [
  {
    id: "law",
    title: "A conveyancing enquiry at 9pm",
    service: "lead-management",
    summary: "Someone has signed a contract and needs a solicitor. The agent gets the reply ready that night.",
    steps: [
      { who: "agent", time: "21:04", text: "Enquiry arrives from the website form" },
      { who: "agent", time: "21:04", text: "Sorted: conveyancing, purchase, cooling-off period running" },
      { who: "agent", time: "21:05", text: "Conflict check: name not found in matters" },
      { who: "agent", time: "21:05", text: "Drafts a reply with two times from the calendar" },
      { who: "you", time: "21:12", text: "Solicitor reads it on their phone and approves" },
      { who: "agent", time: "21:12", text: "Sends the reply, holds both times, opens a CRM record" },
    ],
  },
  {
    id: "refund",
    title: "A refund request on a wrong size",
    service: "ai-customer-support",
    summary: "The agent does the looking up. A person decides about the money.",
    steps: [
      { who: "agent", time: "10:31", text: "Email arrives: jacket too small, wants a refund" },
      { who: "agent", time: "10:31", text: "Finds the order: delivered 6 days ago, inside the returns window" },
      { who: "agent", time: "10:32", text: "Checks stock: next size up is available" },
      { who: "agent", time: "10:32", text: "Drafts a reply offering an exchange or a refund" },
      { who: "you", time: "10:40", text: "Store manager approves it in the support queue" },
      { who: "agent", time: "10:40", text: "Sends the reply with a returns label" },
    ],
  },
  {
    id: "ads",
    title: "Monday’s search terms",
    service: "ai-search-ads",
    summary: "A weekly chore turned into a two-minute decision.",
    steps: [
      { who: "agent", time: "06:00", text: "Pulls last week’s search terms" },
      { who: "agent", time: "06:01", text: "Finds 14 terms with spend and no enquiries" },
      { who: "agent", time: "06:02", text: "Suggests blocking 11, and explains why it would keep 3" },
      { who: "agent", time: "06:02", text: "Suggests moving $40 a day to the campaign that runs out by 2pm" },
      { who: "you", time: "08:20", text: "Marketing manager approves the blocks, cuts the move to $25" },
      { who: "agent", time: "08:20", text: "Makes both changes and notes the $25 limit for next time" },
    ],
  },
  {
    id: "article",
    title: "An article on a rule change",
    service: "content-generation",
    summary: "From news item to finished draft before the first coffee. Then the expert takes over.",
    steps: [
      { who: "agent", time: "07:00", text: "Spots a rule change that affects your customers" },
      { who: "agent", time: "07:04", text: "Checks what people are searching for about it" },
      { who: "agent", time: "07:20", text: "Drafts 700 words in your tone of voice, with four sources" },
      { who: "you", time: "11:15", text: "Your expert fixes a paragraph and adds an example from practice" },
      { who: "you", time: "11:30", text: "Approved for publishing" },
      { who: "agent", time: "11:30", text: "Publishes it and drafts the email to your list" },
    ],
  },
  {
    id: "outreach",
    title: "Ten first messages on LinkedIn",
    service: "ai-agents",
    summary: "Research at machine speed. Messages at a human pace, sent by a human.",
    steps: [
      { who: "agent", time: "08:00", text: "Finds ten people who match your brief" },
      { who: "agent", time: "08:03", text: "Reads what each has posted or announced lately" },
      { who: "agent", time: "08:10", text: "Drafts one short message per person" },
      { who: "you", time: "09:05", text: "You drop two, reword one and send eight" },
      { who: "agent", time: "09:05", text: "Logs who was contacted and sets reminders to follow up" },
    ],
  },
];

export const getExample = (id: string) => examples.find((e) => e.id === id)!;

/** The interactive run on the homepage. Also made up. */
export type DemoRun = {
  id: string;
  tab: string;
  log: { time: string; text: string }[];
  sheet: string;
  draft: string[];
  shorter: string[];
  approved: string;
  after: { time: string; text: string }[];
};

export const demoRuns: DemoRun[] = [
  {
    id: "enquiry",
    tab: "A new enquiry",
    log: [
      { time: "21:04", text: "Enquiry arrives from the website" },
      { time: "21:04", text: "Sorted: house purchase, urgent" },
      { time: "21:05", text: "Finds two gaps in Thursday’s calendar" },
      { time: "21:05", text: "Writes a reply" },
    ],
    sheet: "Reply to Priya",
    draft: [
      "Hi Priya,",
      "Congratulations on the house. Yes, we can act for you, and we can start before your cooling-off period ends.",
      "I have 10:30am or 2pm this Thursday for a 20-minute call. Which suits? If you attach the contract, we’ll have read it before we speak.",
    ],
    shorter: [
      "Hi Priya,",
      "Yes, we can act for you, and we can start before your cooling-off period ends. Does 10:30am or 2pm Thursday suit for a quick call?",
    ],
    approved: "ok, send it",
    after: [
      { time: "21:06", text: "Reply sent" },
      { time: "21:06", text: "Both times held in the calendar" },
      { time: "21:06", text: "Record opened in the CRM" },
    ],
  },
  {
    id: "ads",
    tab: "An ad budget",
    log: [
      { time: "06:00", text: "Pulls yesterday’s Google Ads numbers" },
      { time: "06:01", text: "Emergency Plumbing ran out of budget at 1:50pm" },
      { time: "06:01", text: "Bathroom Ideas: $310 spent, no calls" },
      { time: "06:02", text: "Writes a recommendation" },
    ],
    sheet: "Move $40 a day",
    draft: [
      "Move $40 a day from Bathroom Ideas to Emergency Plumbing.",
      "Emergency Plumbing has run out of money before 2pm four days in a row, and the phone was still ringing. Bathroom Ideas has spent $310 this fortnight without a call.",
      "Total spend stays the same. I’ll check again on Friday.",
    ],
    shorter: [
      "Move $40 a day from Bathroom Ideas (no calls) to Emergency Plumbing (out of budget by 2pm). Same total spend.",
    ],
    approved: "yep, do it",
    after: [
      { time: "08:12", text: "Budgets changed" },
      { time: "08:12", text: "Friday check added" },
      { time: "08:12", text: "Note saved with your name and the time" },
    ],
  },
  {
    id: "refund",
    tab: "A refund",
    log: [
      { time: "10:31", text: "Email arrives: jacket too small" },
      { time: "10:31", text: "Finds the order, delivered 6 days ago" },
      { time: "10:32", text: "Next size up is in stock" },
      { time: "10:32", text: "Writes a reply" },
    ],
    sheet: "Reply to Marcus",
    draft: [
      "Hi Marcus,",
      "Sorry the jacket came up small. We have the next size in stock, so I can swap it for you at no charge, or refund the $189 to your card.",
      "Tell me which you’d like. The returns label is attached either way.",
    ],
    shorter: ["Hi Marcus,", "Sorry about the fit. Would you like the next size up, or your $189 back? Returns label attached."],
    approved: "good, send",
    after: [
      { time: "10:33", text: "Reply and label sent" },
      { time: "10:33", text: "One jacket put aside in the next size" },
      { time: "10:33", text: "Refund not made. Waiting for Marcus to choose" },
    ],
  },
];
