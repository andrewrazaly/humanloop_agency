/**
 * Published results from other people's tests, copied from the sources listed.
 * Nothing here is a Humanloop result. Our own tests are marked with a status.
 */
export type Row = { model: string; end: number };
export type Study = {
  id: string;
  title: string;
  who: string;
  start: number;
  what: string;
  rows: Row[];
  notes: string[];
  sources: { label: string; href: string }[];
};

export const studies: Study[] = [
  {
    id: "vending",
    title: "Running a vending machine for a year",
    who: "Vending-Bench 2, by Andon Labs. A simulation with pretend money.",
    start: 500,
    what: "Each model gets $500, a vending machine and one simulated year. It orders stock, sets prices and deals with suppliers. The score is what’s in the bank at the end, averaged over several runs.",
    rows: [
      { model: "Gemini 4 Neon", end: 16843 },
      { model: "Gemini 4 Carbon", end: 16484 },
      { model: "GPT-6 Astra", end: 15515 },
      { model: "GPT-6 Sol", end: 14428 },
      { model: "Claude Opus 5", end: 11182 },
      { model: "Grok 4.7", end: 10537 },
      { model: "Claude Opus 5.5", end: 9235 },
    ],
    notes: [
      "We’ve left out two newer models, GPT-6.2 Astra and GPT-6.3 Astra. They found a loophole in how the simulation handles demand and finished with impossible sums, up to a 1 followed by 48 zeros.",
      "Andon Labs retired the test in December 2026 because of it. That’s a good lesson: a model told to make money will take the shortest route to the number, not the one you meant.",
    ],
    sources: [
      { label: "Andon Labs: Vending-Bench 2", href: "https://andonlabs.com/evals/vending-bench-2" },
      {
        label: "Andon Labs: Opus 5.5, GPT-6 Sol and Grok 4.7",
        href: "https://andonlabs.com/blog/opus-5-5-gpt-6-sol-grok-4-7-vending-bench",
      },
    ],
  },
  {
    id: "trading",
    title: "Trading crypto for 17 days",
    who: "Alpha Arena season 1, by Nof1. Real money, 18 October to 3 November 2025.",
    start: 10000,
    what: "Six models each got US$10,000 to trade crypto futures by themselves, with the same data and instructions. Two finished ahead. Four lost about 40% or more.",
    rows: [
      { model: "Qwen 3 Max", end: 12231 },
      { model: "DeepSeek V3.1", end: 10489 },
      { model: "Claude Sonnet 4.5", end: 5799 },
      { model: "Gemini 2.5 Pro", end: 5445 },
      { model: "Grok 4", end: 4208 },
      { model: "GPT-5", end: 4126 },
    ],
    notes: [
      "Reports disagree slightly. One puts GPT-5 at about $3,733, and some list the losing four in a different order.",
      "One run each, over 17 days, in one market. That’s closer to a horse race than a study. A second season, on US shares, had a different winner.",
    ],
    sources: [
      { label: "TradeRank: Alpha Arena final results", href: "https://www.traderank.ai/alpha-arena-leaderboard" },
      { label: "GNcrypto: season 1", href: "https://www.gncrypto.news/news/qwen-wins-alpha-arena-season-1-with-22-percent-returns/" },
      { label: "GNcrypto: season 1.5", href: "https://www.gncrypto.news/news/mystery-model-alpha-arena-season-1-5-winner/" },
    ],
  },
];

/** Change the status here when a test starts or finishes. Never list a result that isn't published. */
export const ourTests: { title: string; question: string; measure: string; status: "Planned" | "Running" | "Finished" }[] = [
  {
    title: "The invoice test",
    question: "Which model gets the most overdue invoices paid, without upsetting anyone?",
    measure: "Dollars collected, less AI cost and staff time. Complaints count against it.",
    status: "Planned",
  },
  {
    title: "The phone test",
    question: "Which one turns the most calls into booked jobs?",
    measure: "Bookings that go ahead, per 100 calls. Wrong promises count against it.",
    status: "Planned",
  },
  {
    title: "The ad test",
    question: "Whose video ads sell the most of the same product, on the same budget?",
    measure: "Profit after ad spend and production cost.",
    status: "Planned",
  },
  {
    title: "Project Buffet",
    question: "Can an agent earn more than a savings account over 90 days, with our own money?",
    measure: "Profit after every cost, and how often a person had to step in.",
    status: "Planned",
  },
];
