import { article } from "../markdown";
import type { Post } from "../posts";

export const humanInTheLoop: Post = {
  slug: "human-in-the-loop-ai-for-business",
  title: "Human-in-the-loop AI: get the speed, keep the final say",
  summary: "What the phrase means, which steps need a person, and what a good approval looks like.",
  published: "2027-01-19",
  updated: "2026-12-25",
  service: { label: "Custom AI agents", href: "/services/ai-agents" },
  ...article(`
Human-in-the-loop AI means the AI does the preparation, then stops and waits for a person before anything important happens. It reads, sorts and drafts. You check it and approve it before it’s sent, paid or published.

## Why not let it run by itself?

Most of the time it would be fine. The trouble is the other times: a blunt email to your best customer, a fake invoice paid, a wrong claim on your website. Cleaning that up takes longer than the job did.

So we work to one rule. The agent does the work. You sign it off. You can see the steps on [how it works](/how-it-works).

## Which steps need a person

Approving everything is slower than doing it yourself. Sort the steps by what happens if one goes wrong.

| If it goes wrong | For example | Who does it |
|---|---|---|
| You fix it in a minute | Writing up a call, summarising a PDF, tagging an email | The agent. Look at a few each week |
| Someone outside sees it | Emails to clients, quotes, posts, job applications | The agent drafts. A person approves |
| It costs money or can’t be undone | Payments, refunds, legal or tax advice, contracts, deleting records | A person, with the agent checking for problems |

Our guide to [where an agent should stop](/blog/building-ethical-ai-responsible-automation-framework) goes through the five places we put a person first.

## What a good approval looks like

If approving takes ten minutes, people stop doing it properly. Good [workflow automation](/services/workflow-automation) puts four things in one place:

1. **Where it came from.** The customer’s email or the bill, so nobody goes looking.
2. **The draft.** Ready to go, or close to it.
3. **What looked odd.** “This bank account is different from last time.”
4. **Three choices.** Approve, change it, or say no and why. The reasons are how it gets better.

## Three examples

These are made-up examples, not client results.

- **Quotes.** The agent reads your notes from the call, fills in your prices and drafts the quote. You change the margin and two sentences, then send it.
- **Bills.** It reads each one and matches it to the order. Normal ones wait in a batch for approval. A changed bank account stops until someone has rung the supplier.
- **Enquiries.** Each one gets a drafted reply with the right details in it. Whoever knows the answer approves it from their phone.

## Signs it’s working

- People sometimes change the draft. If you’ve pressed approve 100 times without reading, either look harder or let that step run alone
- You can see who approved what, and when
- The agent stops when it isn’t sure
- Someone reads the reasons for each “no” and fixes the cause
- The job takes less time than before. Measure it, don’t guess

## Starting small

Start with one job. $249 gets it mapped with a small demo. $1,999 builds one [AI agent](/services/ai-agents) for one job, with approval points you choose. $10,000 is for a bigger job, or several agents working together. All paid once, including GST, with software and AI usage paid to those providers. See [all prices](/pricing).

## Frequently asked questions

### Doesn’t approving everything slow it down?
It would, so don’t approve everything. Keep a person on the steps that matter and let the safe ones run. Reading a good draft is quicker than writing one.

### Can it run alone later?
Some of it. Approve everything at first and count how often you change something. When you’ve stopped changing a certain kind of reply, let that kind go out by itself. You can take it back at any time.

### Do we need new software to approve things?
Usually not. Approvals can often happen where you already work, such as email drafts, Slack or Teams. Tell us what you use and we’ll check before we build.

### Does it help with Australian rules?
It helps you show that a person was responsible. Your business still answers for what its AI does, under consumer law, privacy law and any professional rules you work under. This is general information, not legal advice.
`),
};
