import type { Compare } from "@/components/site/compare-table";

export type GroupId = "found" | "make" | "sell" | "office" | "advise";

export const groups: { id: GroupId; name: string; intro: string }[] = [
  { id: "found", name: "Get found", intro: "Search, ads and social, so people who need you can find you." },
  { id: "make", name: "Make things", intro: "Video, photos, websites and apps." },
  { id: "sell", name: "Answer and sell", intro: "Calls, chats and enquiries, from first contact to booked." },
  { id: "office", name: "Run the office", intro: "Bills, documents, reports and the admin between them." },
  { id: "advise", name: "Agents and advice", intro: "Working out what to automate, building it and keeping it working." },
];

export type Run = {
  title: string;
  summary: string;
  steps: { who: "agent" | "you"; time: string; text: string }[];
};

export type Service = {
  slug: string;
  group: GroupId;
  name: string;
  /** One short line for menus and lists. */
  note: string;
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
  /** Made up to show how a job goes. Pages that show it must say so. */
  run: Run;
  faqs: { q: string; a: string }[];
  /** Australian rules that affect the job, with the source. */
  rules?: { title: string; points: string[]; sources: { label: string; href: string }[] };
  related: string[];
  /** Links to our own articles and industry pages. Write them as [words](/address). */
  more?: string[];
  /** A side-by-side table, with a line under it. */
  compare?: { title: string; note: string } & Compare;
  /** An extra section in plain paragraphs. Can hold links. */
  extra?: { title: string; points: { title: string; body: string }[] };
  /** Date the words on the page last changed. Used in the sitemap, so keep it true. */
  updated: string;
};

/** Steps written as "09:00 What happened". A leading * marks the person's step. */
export const run = (title: string, summary: string, steps: string[]): Run => ({
  title,
  summary,
  steps: steps.map((s) => {
    const you = s.startsWith("*");
    const line = you ? s.slice(1) : s;
    return { who: you ? "you" : "agent", time: line.slice(0, 5), text: line.slice(6) };
  }),
});
