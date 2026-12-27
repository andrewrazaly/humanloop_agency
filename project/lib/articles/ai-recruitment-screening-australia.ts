import { article } from "../markdown";
import type { Post } from "../posts";

export const recruitment: Post = {
  slug: "ai-recruitment-screening-australia",
  title: "AI in recruitment: sort the applications, keep the decision",
  summary: "Two hundred applications and one evening to read them. Here’s how AI can check the must-haves and book interviews, while a person decides on everyone.",
  published: "2027-07-15",
  updated: "2026-12-27",
  service: { label: "Our recruitment admin", href: "/services/ai-recruitment" },
  ...article(`
AI in recruitment works best on the admin: checking applications against your must-haves, offering interview times and drafting a reply to everyone. A person still reads the results and makes every decision, including every no. With us, a job ad and a fair screening checklist cost $249, and the admin for one role costs $1,999, once, including GST.

## The problem is reading them all fairly

Two hundred applications arrive. You read the first thirty carefully, the next fifty quickly, and then it’s 10pm. Whoever applied on day three had less of a chance than whoever applied on day one.

A list that checks every application against the same few points fixes that part. It doesn’t tell you who to hire.

## What to hand over, and what to keep

| The step | What the agent does | What a person does |
|---|---|---|
| The ad | Drafts it from a short chat | Approves the role, the pay and the must-haves |
| Applications | Marks each must-have as met, not met or unclear, and quotes the line it used | Reads the list, including the “not met” ones |
| Unclear ones | Drafts one question to the applicant | Approves it |
| Interviews | Offers times and books them | Runs the interview |
| Replies | Drafts one for everybody | Approves them, and adds a line for people who got close |
| The decision | Nothing | All of it |

## Write the must-haves before you post the ad

Keep it to three to five things the job can’t be done without, and make each one something you could prove. “Holds a current forklift licence” is good. “A great cultural fit” isn’t, because it means whatever the reader wants it to mean.

Then ask of each one: does the job need this, or are we just used to it? A driver’s licence for a desk job shuts people out for no reason.

## Fairness and the law

It’s unlawful to turn down an applicant because of things like age, sex, race, disability or family responsibilities. The Fair Work Ombudsman has a [fact sheet on workplace discrimination](https://www.fairwork.gov.au/tools-and-resources/fact-sheets/rights-and-obligations/workplace-discrimination), and it covers people applying for jobs. The Australian Human Rights Commission has a [checklist for employers using AI in recruitment](https://humanrights.gov.au/resource-hub/by-resource-type/publications/ai-and-recruitment-compliance-checklist).

Software can discriminate without being told to. A gap in a CV might be a baby. A postcode might stand in for something else. So:

1. **No mystery scores.** If it can’t show the line in the CV, don’t use it.
2. **No automatic no.** A person looks before anyone is turned down.
3. **Hide what doesn’t matter.** Names, photos and dates of birth can come out before the check.
4. **Compare who gets through.** If one group keeps dropping out, stop and find out why.
5. **Tell applicants.** One line in the ad is enough.

If you’re covered by the Privacy Act, there’s also a rule from December 2026 about [software that helps make decisions about people](https://www.oaic.gov.au/__data/assets/pdf_file/0021/269013/APP-1.7-1.9-Transparency-Obligation-Fact-Sheet.PDF). This is general information, not legal advice.

## Test it on a job you’ve already filled

Take 20 old applications, with names removed, and run them through. Would the person you hired have made the list? Who did it mark as unclear, and were they? If it would have hidden someone good, change the must-haves, not just the software.

## What it costs with us

- **$249** gets you one job ad, a fair screening checklist and three reply templates.
- **$1,999** handles the admin for one role, with a fairness check before you use it.
- **$10,000** sets up a system for up to ten types of role, connected to your job boards and HR system.

You pay once, including GST. Job ads and software are paid to those providers. See [all prices](/pricing).

## When to skip it

- You hire once a year and get 15 applications. Read them.
- The job is mostly about manner and trust. Meet people sooner.
- Nobody has time to check the list. Then it’s the software deciding, and that’s the thing to avoid.

Writing your staff rules too? Start with our [one-page AI policy](/blog/ai-governance-privacy-act-australia).

## Frequently asked questions

### Is it legal to use AI to screen CVs in Australia?
It isn’t banned, but discrimination and privacy law still apply, and you’re responsible for the result. Keep a person on every decision and get advice for your situation.

### Will it miss good people with a messy CV?
It might, which is why it marks things as unclear and doesn’t reject anyone. Someone should read those by hand.

### Does it work with SEEK?
Applications that arrive by email are the simplest place to start. Job boards are connected in the $10,000 set-up, and it depends on the access they allow, so ask us first.

### Should we tell applicants?
Yes. Say that software helps sort applications and that a person makes the decisions.
`),
};
