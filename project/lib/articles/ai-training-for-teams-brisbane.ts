import { article } from "../markdown";
import type { Post } from "../posts";

export const aiTraining: Post = {
  slug: "ai-training-for-teams-brisbane",
  title: "AI training for teams in Brisbane: what a useful session looks like",
  summary: "Most AI workshops are forgotten by Monday. Here’s what to ask for instead, what each team should practise, and a plan for the month after.",
  published: "2026-12-28",
  updated: "2026-12-28",
  service: { label: "Our AI training", href: "/services/ai-training" },
  ...article(`
Good AI training has your team doing their own work in the room, with their own files, and leaving with something they’ll use on Monday. It also tells them what never to paste in. With us, a one-hour online session for up to ten people costs $249, and a half-day workshop in Brisbane or online costs $1,999, once, including GST.

## Why most workshops don’t stick

The slides are clever and the examples are about somebody else. Someone asks for a poem. Everybody laughs, and on Monday the accounts person goes back to retyping remittances.

Three things are usually missing:

1. **Their own work.** People remember what fixed a problem they have.
2. **A clear rule.** If nobody says what’s safe to paste in, careful people won’t use it and careless people will use it badly.
3. **Something to keep.** A saved prompt gets used again. A good idea doesn’t.

## What each team should practise

| Team | Practise on | Leave with |
|---|---|---|
| Owners and managers | Choosing which jobs to hand over and where to approve | A short list of jobs, ranked |
| Sales | Call notes, first drafts of quotes, follow-up emails | Three saved prompts in their own tone |
| Accounts and admin | Messy spreadsheets, long PDFs, reminder emails | A list of what to take out before pasting |
| Marketing | Turning a phone call with an expert into a draft | A checklist for facts and tone |

Whoever does your hiring can practise on job ads and interview questions, and we can take on [the recruitment admin](/services/ai-recruitment) as well. Mixing teams is fine for an hour. For half a day, group people who do similar work.

## Before the session

- Ask each person for one task they’d love to stop doing
- Collect a few real examples, with names and numbers removed
- Decide which tool you’re approving, and get everyone logged in
- Write the “never paste this” list

Getting logged in sounds silly. It can eat the first 40 minutes.

## The month after

- **Week 1:** Everyone uses one thing they made, on real work.
- **Week 2:** Fifteen minutes together. What worked, and what was rubbish?
- **Week 3:** One person per team looks after the shared prompts.
- **Week 4:** Pick the task that comes up every day. It may be ready for [workflow automation](/services/workflow-automation).

If you only do one of these, do week 2.

## Training or automation?

Choose training when people do varied work that needs judgement: writing, reading and planning. Choose automation when the same job arrives every day in the same way, like bills or missed calls.

Not sure? Count how often the job happens. More than ten times a week, and always the same, points to automation.

## How to tell if it worked

Ask two questions before the session and again a month later: how often do you use it, and what for? “Every day, for quotes” is a result. “It was interesting” isn’t.

## What it costs with us

- **$249** is a one-hour online session for up to ten people, with two exercises and a one-page guide.
- **$1,999** is a half-day workshop for up to 15 people, built from your real work, with a follow-up a month later.
- **$10,000** trains up to 100 people across eight sessions, by role, with an AI policy and a check after three months.

You pay once, including GST. AI tools are paid to those providers. We’re at 111 Eagle Street in the city, and we can come to you in Brisbane. See [all prices](/pricing).

## When to skip it

- You haven’t chosen a tool or set any rules. Do that first.
- Nobody will have time to use it for the next month
- One person needs help. Sit with them for an hour.

Need the rules first? Copy our [one-page AI policy](/blog/ai-governance-privacy-act-australia).

## Frequently asked questions

### Do people need to be good with computers?
No. If they can write an email, they can do the exercises.

### Which tool do you teach?
Whichever one you’ve approved, such as Copilot, ChatGPT, Claude or Gemini. The habits carry over: give it context, check the answer and leave out private details.

### How many people should come?
Up to 15 for the half-day, so everyone gets help with their own task. For more, we run separate sessions by role.

### Can you use our own documents?
Yes, and it’s better that way. Send a few examples with names and private details taken out, and we’ll build the exercises around them.
`),
};
