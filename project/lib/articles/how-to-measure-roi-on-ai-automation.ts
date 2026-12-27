import { article } from "../markdown";
import type { Post } from "../posts";

export const roiAutomation: Post = {
  slug: "how-to-measure-roi-on-ai-automation",
  title: "How to measure ROI on AI automation: a self-audit and payback model for SMEs",
  summary: "AI vendors promise big savings. Here’s how to measure your own baseline, count the real costs, and work out payback on an automation before and after you buy.",
  published: "2026-12-28",
  updated: "2026-12-28",
  service: { label: "Our AI consulting and audits", href: "/services/ai-consulting" },
  ...article(`
To measure ROI on AI automation, record how long a task takes and what it costs before you start, add up every cost of the automation, and compare the monthly saving with those costs to find the payback period. Measure again after launch, using the same method. With us, a one-hour call and a one-page plan cost $249, and an audit of one team costs $1,999, once, including GST.

## Why vendor ROI figures are hard to trust

Search for AI automation ROI and you’ll find large percentages and short payback periods. Many come from vendors selling automation, and few explain how they measured time saved or whether quality stayed the same.

Time saved only counts if it’s used for something valuable. An hour saved that turns into more scrolling isn’t a saving. So measure your own task, with your own numbers.

## Step 1: baseline the task

Pick one task. For two to four weeks, record how often it happens, how long it takes each time, who does it, and how often it needs fixing. Use a simple spreadsheet or tally sheet.

Also record the outcome that matters: enquiries answered, quotes sent, invoices processed, or bookings made. If the task affects revenue, note that too.

## Step 2: count all the costs

| Cost | What to include | Often forgotten? |
|---|---|---|
| Set-up | Build, mapping, testing and training | No |
| Software | Subscriptions and AI usage fees | Sometimes |
| Usage | Call charges, message fees, API costs | Often |
| Staff time | Reviewing drafts, fixing errors, updating rules | Often |
| Change | Time to adjust processes and retrain staff | Often |
| Ongoing care | Monitoring, fixes when systems change | Often |

Our prices are one-off and include GST, but software, AI usage and call charges are paid to those providers and aren’t included. Count them.

## Step 3: work out the monthly benefit

The monthly benefit is time saved multiplied by the hourly cost of the person doing the task, plus any extra profit from work that would otherwise be lost, such as missed calls that become jobs. Subtract any extra costs the automation adds.

Be conservative. If you’re unsure how much time will be saved, use the lower estimate.

## Step 4: calculate payback and ROI

Payback period is the total set-up cost divided by the monthly net benefit. ROI over a period is the net benefit over that period, minus costs, divided by costs.

Say a task takes 20 hours a month, at $45 an hour, which is $900 a month. An automation costing $1,999 to set up, plus $80 a month in software and usage, cuts the task to 8 hours, but staff spend 2 hours a month reviewing it. The net saving is 10 hours, or $450, minus $80, which is $370 a month. Payback is about five and a half months. Those figures are made up.

## Step 5: measure again after launch

After four to eight weeks, measure the same task the same way. Compare time, errors and outcomes with your baseline. If the saving is smaller than expected, look at why: staff may not trust the drafts, or the task may have more exceptions than you thought.

The [ATO’s record-keeping guidance](https://www.ato.gov.au/businesses-and-organisations/preparing-lodging-and-paying/record-keeping-for-business) is a reminder to keep invoices and records of costs. The National AI Centre’s [guidance on AI adoption](https://www.ai.gov.au/staying-safe-and-responsible/essential-ai-practices/guidance-ai-adoption-implementation-guidance) covers planning and reviewing AI use in a business. If automation changes staff duties, check the [Fair Work Ombudsman](https://www.fairwork.gov.au/) for workplace obligations. This is general information, not legal advice.

## Getting help with the baseline

Our [AI consulting and audits](/services/ai-consulting) can help map a task and estimate costs before you commit. [Workflow automation](/services/workflow-automation) is where many of these projects start.

## What it costs

The $249 option is a one-hour call and a one-page plan. The $1,999 option is an audit of one team. The $10,000 option is a plan for the whole business, and help starting it. All prices are one-off and include GST. See [all prices](/pricing).

## Include quality and risk in the result

ROI isn’t only about hours. An automation that saves time but sends wrong information to customers can cost more than it saves, through refunds, complaints or lost trust.

Track errors, corrections and complaints alongside time saved. If drafts need heavy editing, count the review time as a cost. If customers complain about the automated step, note it and decide whether the process needs changing.

Also consider risk that is hard to price, such as privacy or compliance problems. A cheaper tool that stores customer data carelessly may not be cheaper in the long run.

## Who it suits

It suits an owner or manager deciding whether to automate a repeat task, or checking whether an automation already running is worth its cost. A $249 call can test the numbers for one task. A business comparing several teams or processes would look at the $1,999 audit.

## When to skip it

Skip a detailed ROI study for a very small, cheap test where the cost of measuring is more than the cost of trying. Skip ROI claims from vendors that don’t show their method.

## Before you switch it on

- Choose one task and record a baseline for two to four weeks
- List every cost, including usage, review time and ongoing care
- Use conservative estimates for time saved
- Set a date to measure again after launch
- Compare outcomes, not just time, including errors and customer complaints

## Frequently asked questions

### What is a good payback period for AI automation?
There’s no single answer. Many small businesses look for payback within a year, but it depends on the task and the cost.

### Should we count time saved as money saved?
Only if the time is used for valuable work, or reduces paid hours or overtime.

### How long should we measure the baseline?
Two to four weeks is usually enough to see normal variation, longer if the task is seasonal.

### What if the ROI is negative?
Stop or change the automation. A negative result is useful if it stops you spending more.
`),
};
