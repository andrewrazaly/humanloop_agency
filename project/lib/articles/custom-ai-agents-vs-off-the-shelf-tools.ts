import { article } from "../markdown";
import type { Post } from "../posts";

export const customVsOffShelf: Post = {
  slug: "custom-ai-agents-vs-off-the-shelf-tools",
  title: "Custom AI agents vs off-the-shelf tools: which does your business need?",
  summary: "An off-the-shelf AI tool can be running this afternoon. A custom agent fits your exact process. Here’s how to tell which one your job needs, and what each costs.",
  published: "2027-05-11",
  updated: "2026-12-26",
  service: { label: "Our custom AI agents", href: "/services/ai-agents" },
  ...article(`
Off-the-shelf AI tools are ready-made apps you subscribe to, such as an AI writing assistant or a chatbot builder. Custom AI agents are built around one job in your business, connected to your tools, with approval points you choose. Start with an off-the-shelf tool if it fits the job well enough. With us, custom agent development costs $249 to map one job or $1,999 for one working agent, once, including GST.

## Start with the job, not the tool

The right choice depends on the job. If the job is common, such as drafting emails or summarising documents, a ready-made tool probably does it well. If the job follows steps that are particular to your business, such as checking orders against your price list before entering them, a custom agent is more likely to fit.

A useful test is to write the job down as instructions for a new starter. If a generic tool can follow those instructions with little change, buy the tool. If the instructions depend on your systems, your rules and your exceptions, consider custom.

## How the two compare

| Question | Off-the-shelf tool | Custom AI agent |
|---|---|---|
| Time to start | Often the same day | Days to weeks, after mapping the job |
| Fit to your process | You adapt to the tool | Built around your steps and rules |
| Connections to your systems | Limited to what the tool supports | Built for the systems the job needs |
| Approval points | Whatever the tool offers | Set where you want them |
| Upkeep | Handled by the vendor | Needs an owner, and testing when systems change |
| Cost pattern | Monthly subscription per user | One-off build, plus software and AI usage |

Neither column wins outright. A subscription looks cheap until five staff each need a seat and someone still copies results between systems. A custom build looks expensive until it removes hours of retyping every week.

## Do the sum before you buy

Compare the yearly cost of each option against the time it saves. Say a job takes six hours a week, and a staff member’s time costs $45 an hour. That’s $270 a week, or about $14,000 a year. If an off-the-shelf tool at $60 a month removes half of that time, it saves about $6,300 a year after its cost. If a $1,999 custom agent removes most of it, the saving is larger, but only if the agent really fits. Those figures are made up.

Vendors on both sides publish comparison figures that favour their own model. Ask for a trial on your own work instead.

## Questions to ask before a custom build

Ask who owns the prompts, data and accounts. Ask what happens if the builder disappears, and whether your team can see a log of what the agent did. Ask how the agent is tested before it touches customers, and who fixes it when one of your systems changes.

Our [custom AI agents](/services/ai-agents) are tested on past examples where you already know the right answer, and every step is logged. If you’re not sure which job to start with, [AI consulting](/services/ai-consulting) maps the options first.

## Data and privacy still apply

Whichever option you choose, check what personal information the tool can see. The [OAIC’s guidance on commercially available AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) covers entering personal information into AI tools, and the [small business privacy](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business) page explains when the Privacy Act applies.

The National AI Centre’s [guidance on AI adoption](https://www.ai.gov.au/staying-safe-and-responsible/essential-ai-practices/guidance-ai-adoption-implementation-guidance) is a useful reference for putting AI into a business responsibly. This is general information, not legal advice.

## What it costs

For custom agents, $249 maps one job and includes a small working demo. The $1,999 set-up builds one agent doing one job, with up to three tools connected and approval points you choose. The $10,000 build covers a bigger job, or several agents working together, connected to your main systems. All prices are one-off and include GST. See [all prices](/pricing).

## Who it suits

A custom agent suits a business with a repeat job that depends on its own systems and rules, where off-the-shelf tools leave too much manual work. That’s one agent at $1,999. A bigger job across several systems would need the $10,000 build. If a ready-made tool already does the job well, use that.

## When to skip it

Skip custom development if an off-the-shelf tool already handles the job well enough, or if the job changes every month and nobody can keep the rules current. Skip it too if the job happens rarely, because the build won’t pay for itself.

## Before you switch it on

- Write the job down as steps for a new starter, including exceptions
- Trial an off-the-shelf tool on real examples first
- List the systems the job touches and who controls access
- Decide where a person must approve before anything is sent or changed
- Test on past examples where you know the right answer

## Frequently asked questions

### Is a custom AI agent better than ChatGPT?
Not always. A general assistant is good for one-off tasks. A custom agent is built to do one repeat job inside your systems, with rules and approvals.

### How long does a custom agent take to build?
It depends on the job and the systems involved. Mapping the job properly first is what keeps the build short.

### Can we start with a tool and move to custom later?
Yes. Many businesses start with an off-the-shelf tool and build custom only when the gaps become clear.

### Who maintains a custom agent?
Someone needs to own it. When your systems or rules change, the agent needs testing and updating.
`),
};
