import { article } from "../markdown";
import type { Post } from "../posts";

export const readiness: Post = {
  slug: "ai-automation-readiness-checklist-small-business",
  title: "Is your business ready for AI automation? A practical checklist for Australian SMEs",
  summary: "Before you pay for AI, check whether the job is clear, the information is written down and someone can own it. Here’s how to tell.",
  published: "2027-03-30",
  updated: "2026-12-26",
  service: { label: "Our AI consulting and audits", href: "/services/ai-consulting" },
  ...article(`
An AI automation readiness check looks at one job in your business and asks whether it’s clear enough, frequent enough and safe enough to automate. It checks whether the steps are written down, the information is in one place, and someone can review the results. With us, a one-hour call and a one-page plan costs $249, and an audit of one team costs $1,999, once, including GST.

## Start with a job, not a tool

Many businesses start by asking which AI tool to buy. A better first question is which job you want done differently. Answering the phone, replying to enquiries, entering bills and drafting support replies are all jobs.

If the job is vague, the automation will be vague too. [AI consulting and audits](/services/ai-consulting) start by mapping how the job is done today.

We haven’t found an independent Australian figure for how many small business AI projects fail. Surveys on this topic often come from software vendors or consultancies. Judge readiness by your own job, not by a headline.

## Six questions to ask about one job

First, does the job happen every week? Rare jobs are hard to test and rarely pay back. Second, can you describe the steps? If the person who does it can’t explain it, an AI can’t follow it. Third, is the information written down? Prices, policies and FAQs need to exist somewhere.

Then ask what happens if it’s wrong. A wrong internal note is cheap, but a wrong refund promise isn’t. Ask who will check it, because someone needs to review results, at least at first. Finally, ask whether you can measure it now. Count hours, missed calls or reply times before you start.

## A simple score

Give each question a score from 0 to 2. Two means yes, one means partly, zero means no.

| Question | 0 | 1 | 2 |
|---|---|---|---|
| Happens weekly | Rarely | Monthly | Weekly or daily |
| Steps can be described | No | Roughly | Clearly |
| Information written down | No | Some | Most |
| Cost of a mistake | High | Medium | Low |
| Someone to check | No one | Sometimes | Named person |
| Can measure now | No | Partly | Yes |

A score of 9 to 12 suggests the job is worth testing. A score of 5 to 8 means fix the gaps first. Below 5, pick a different job.

## Government guidance points the same way

The National AI Centre’s [guidance for AI adoption](https://www.ai.gov.au/staying-safe-and-responsible/essential-ai-practices/guidance-ai-adoption-implementation-guidance) says organisations should keep human oversight, and that the same tool can create very different risks depending on how it’s used. It suggests reviewing each use on its own. That’s why this checklist looks at one job at a time.

The [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) says organisations adopting a commercially available AI product should check whether it suits the intended use, how human oversight can be built in, and who will have access to personal information. Add those questions if the job involves customer details.

The [ACCC](https://www.accc.gov.au/business/artificial-intelligence-ai-and-consumer-law) says businesses’ consumer law obligations continue when they use AI. If the job talks to customers, plan who checks what it says. This is general information, not legal advice.

## Do the sum before you buy

Estimate the hours the job takes each month, and what an hour of that time is worth. Say a job takes ten hours a month, automation halves it, and the time is worth $45 an hour. That’s $225 a month, so a $1,999 set-up takes about nine months to pay for itself. Those figures are made up. Include software and AI usage costs too.

## What it costs

- **$249** gets you a one-hour call and a one-page plan.
- **$1,999** is an audit of one team.
- **$10,000** is a plan for the whole business, and help starting it.

All prices are one-off and include GST. See [all prices](/pricing).

## Involve the person who does the job

The person who does the job now knows where it goes wrong. Ask them which steps take longest, which exceptions come up, and what they check before finishing. Their answers often show whether the job is ready, and they become the best person to review the automation later.

If staff worry that automation means losing their job, say what the time saved will be used for. People are more likely to help test something if they know why it’s being built.

## Who it suits

It suits an owner who thinks AI could help but isn’t sure where to start, and wants one job assessed before spending more. That’s the $249 call or the $1,999 audit of one team. A business planning AI across several teams would need the $10,000 plan.

## When to skip it

- **You already know the job and it’s simple.** A $249 test of that job may tell you more.
- **Your basics aren’t in place.** If enquiries go to a personal inbox nobody checks, fix that first.
- **You want AI because competitors have it.** Start with a problem you can measure.

## Before you switch it on

- Pick one job and name the person who does it now
- Write down the steps, including exceptions
- Gather the prices, policies and templates it relies on
- Measure the current time, cost or missed work
- Decide who reviews results for the first month

## Frequently asked questions

### Do we need clean data first?
You need the information the job relies on to be accurate. You don’t need every system cleaned up.

### How long does a readiness check take?
The $249 option is a one-hour call and a one-page plan.

### What if the answer is not yet?
That’s a useful result. The plan will say what to fix first.

### Can staff use ChatGPT instead?
For some tasks, yes. Set rules for what customer information can go into public tools.
`),
};
