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
