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

/**
 * Independent studies we quote as proof, on the homepage and at /research#works.
 * Each number was read in the paper or the university's own summary. Keep the
 * limits next to the claim, and never present any of these as our own results.
 */
export type Proof = {
  id: string;
  number: string;
  /** Finishes the sentence the number starts. */
  claim: string;
  who: string;
  how: string;
  limits: string;
  source: { label: string; href: string };
};

export const proofs = {
  replies: {
    id: "replies",
    number: "15%",
    claim: "more customer problems solved an hour when AI drafts and a person decides.",
    who: "Stanford and MIT",
    how: "5,172 customer support staff got an AI that suggested replies. They could use, edit or ignore each one. On average they solved 15% more problems an hour.",
    limits:
      "One large software support company. Newer staff gained the most. The most experienced got slightly faster, but their quality dipped a little.",
    source: { label: "Generative AI at Work, Quarterly Journal of Economics, 2025", href: "https://arxiv.org/abs/2304.11771" },
  },
  voice: {
    id: "voice",
    number: "78%",
    claim: "of job applicants picked the AI voice when they could have had a person.",
    who: "University of Chicago",
    how: "In a trial with 70,000 applicants for real jobs, one group could choose who ran their phone interview. 78% chose the AI. People interviewed by the AI were also 12% more likely to get a job offer.",
    limits:
      "These were call centre job interviews in the Philippines, not plumbing calls, and applicants found the AI less natural. It’s an early paper, and one author later took an unpaid role at the company involved.",
    source: { label: "Voice AI in Firms, 2026", href: "https://arxiv.org/abs/2607.28222" },
  },
  ads: {
    id: "ads",
    number: "19%",
    claim: "more clicks, at best, for ads made entirely by AI than by human experts.",
    who: "NYU Stern",
    how: "Researchers compared ads made by human experts, ads touched up by AI and ads made entirely by AI. The all-AI ones did best, with up to 19% more clicks.",
    limits:
      "Up to 19% is the best case, not the average. Using AI to touch up a human’s ad made no real difference, and telling people an ad was made with AI cut clicks by 31.5%.",
    source: {
      label: "NYU Stern’s summary",
      href: "https://www.stern.nyu.edu/experience-stern/faculty-research/ai-advertising-paradox",
    },
  },
  paperwork: {
    id: "paperwork",
    number: "40%",
    claim: "less time on everyday work writing, and the work was rated better.",
    who: "MIT",
    how: "453 professionals did writing jobs from their own field, like emails and reports. The ones with AI took 40% less time, and independent judges scored their work 18% higher.",
    limits:
      "Short, one-off writing tasks with a 2022 model. It didn’t test a whole job, or tasks that need facts only your business knows.",
    source: {
      label: "MIT News on the study in Science, 2023",
      href: "https://news.mit.edu/2023/study-finds-chatgpt-boosts-worker-productivity-writing-0714",
    },
  },
} satisfies Record<string, Proof>;

/** Change the status here when a test starts or finishes. Never list a result that isn't published. */
export const ourTests: { title: string; question: string; measure: string; status: "Planned" | "Running" | "Finished" }[] = [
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
