import { article } from "../markdown";
import type { Post } from "../posts";

export const workflowGuide: Post = {
  slug: "ai-workflow-automation-small-business",
  title: "AI workflow automation for small business: how to pick the first job",
  summary: "Start with the most boring task you do every week. Here’s how to find it, work out if it’s worth automating, and stop it breaking quietly.",
  published: "2026-12-28",
  updated: "2026-12-28",
  service: { label: "Our workflow automation", href: "/services/workflow-automation" },
  ...article(`
AI workflow automation connects the tools you already use and adds a step that can read: an email, a PDF, a photo of a form. It pulls out what matters and prepares the next step for you to approve. With us, one small automation costs $249, and one whole process from start to finish costs $1,999, once, including GST.

## What the AI part adds

Ordinary automation is a rule. When a form comes in, add a row to the spreadsheet. It works well until a customer sends a rambling email with three questions and a blurry photo.

That’s the gap AI fills. A good set-up uses each part for what it’s good at:

- **Rules** move the data, do the maths and check for double-ups
- **AI** reads the messy bits, sorts them and drafts a reply
- **A person** approves anything that costs money or goes to a customer

## Find your first job in 15 minutes

Write down every task your team does more than ten times a week that means copying something from one place to another. Then ask four questions about each.

| Task | How often | How messy | If it goes wrong | A good first job? |
|---|---|---|---|---|
| Sorting the inbox and drafting replies | Daily | Very | You catch it before sending | Yes |
| Entering supplier bills | Weekly | Fairly | Costly, so it needs approval | Yes |
| The Monday sales report | Weekly | A bit | Only your team sees it | Yes |
| Big one-off proposals | Monthly | Very | You could lose the job | No |
| Replacing your whole system | Once | Very | Everything stops | No |

Pick the one people complain about most. If that’s the big proposals, there’s a [separate way to handle tenders](/services/tender-writing).

## Work out if it’s worth it

Hours saved a week, times what an hour costs you, times the weeks you work.

Say you save four hours a week at $45 an hour, over 48 weeks. That’s $8,640 a year, so a $1,999 set-up pays for itself in about 11 weeks. Those figures are made up. Time the real task for a fortnight and use yours. Take off the minutes spent checking its work, too.

## Why automations break

Usually nobody notices. A password expires on Tuesday, and on Friday someone asks where the orders went. Four things prevent most of it:

1. **It tells someone.** If a step fails, a person gets a message that day.
2. **It never does it twice.** Running a job again mustn’t send the same email or enter the same bill.
3. **It knows when it’s unsure.** Anything it can’t read goes to a person, not into your accounts.
4. **It’s written down.** One page: what starts it, what it touches and how to turn it off.

Here’s [how the approval steps work](/how-it-works).

## An example: 120 supplier bills a month

Bills arrive at one email address. The agent reads each one, checks the total and the GST, and saves a draft in the accounts. The bookkeeper approves the clean ones.

If the bank details have changed or a price has jumped, it stops and asks. This is an example of how it would run, not a client’s result. We set this one up as [invoice processing](/services/invoice-processing).

## What it costs with us

- **$249** gets one small automation working: two tools, one trigger and up to three steps.
- **$1,999** automates one whole process: up to five tools, an approval step, error alerts and handover notes.
- **$10,000** joins up as many as six processes, with one screen showing what’s running and what’s stuck.

You pay once, including GST. Software and AI usage are paid to those providers. See [all prices](/pricing).

## When to skip it

- The task changes every week
- It takes ten minutes a month
- Your software already does it, and nobody has turned the setting on. Look there first.

## Frequently asked questions

### Do we have to change our software?
Usually not. The point is to join up what you have, such as Microsoft 365, Google Workspace, Xero or HubSpot. Tell us what you use and we’ll check before you pay.

### How long does it take to set up?
It depends on the tools and how clear the steps are. We’ll give you a date once we’ve seen the process, before you commit.

### What happens when one of our apps changes?
Something may stop working, which is why the alerts matter. The $10,000 set-up includes a month of fixes. For the others, ask us and we’ll quote before we start.

### Who owns it when it’s finished?
Ask this of anyone you hire, and get it in writing. The accounts it runs on should be in your business’s name, so it keeps going without the person who built it.
`),
};
