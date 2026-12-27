import { article } from "../markdown";
import type { Post } from "../posts";

export const emergencyDispatch: Post = {
  slug: "ai-for-plumbers-and-electricians-emergency-dispatch",
  title: "AI for plumbers and electricians: 24/7 emergency calls and job dispatch",
  summary: "A burst pipe or a sparking switchboard won’t wait until morning. Here’s how an AI phone system can take emergency calls, sort them safely and reach the right person.",
  published: "2026-12-28",
  updated: "2026-12-28",
  service: { label: "Our AI voice receptionist", href: "/services/ai-voice-receptionist" },
  ...article(`
AI for plumbers and electricians can answer emergency calls at any hour, ask a short set of safety questions, sort the job by urgency and contact the on-call tradie with the details. It follows rules you write, and anything dangerous goes straight to a person or to emergency services. With us, it costs $249 for a demo or $1,999 for one line, once, including GST. Call charges are extra.

## Emergency calls come when nobody is at the desk

Plumbing and electrical emergencies don’t follow business hours. A burst pipe at 11pm or a burning smell from a switchboard on a Sunday needs a quick answer, and a voicemail isn’t one.

During the day, the problem is different. The tradie is under a house or up a ladder, and can’t safely take a call. The phone rings out, and the caller tries the next number.

## Safety comes before booking

For these trades, some calls are about safety, not scheduling. The AI should ask simple questions from a list you approve, such as whether water is near power points, whether there’s a burning smell, or whether anyone is hurt. It shouldn’t give repair advice.

| Call | What the AI does | Who acts |
|---|---|---|
| Burst pipe or serious leak | Asks if the water is shut off, marks it urgent | On-call plumber |
| Gas smell | Tells the caller to leave and contact their gas distributor or 000 if in danger | Emergency services |
| Burning smell, sparks or shocks | Tells the caller to stay clear and ring 000 if there’s danger | On-call electrician or 000 |
| No hot water or power to part of the house | Records details and books the next available time | Office or tradie |
| Blocked drain, no overflow | Books a routine visit | Office |
| Quote for planned work | Takes details and offers a time for a quote | Office |

Write these rules with your licensed tradies. They know which calls can’t wait.

## Getting the job to the right person

Dispatch means getting the details to the person who will attend. The AI can send a summary by text or email to the on-call tradie, including the address, the problem, the caller’s number and any safety notes. If the on-call person doesn’t respond within a set time, it should try the next person on your list.

Keep a record of every call and every handover. If a customer says nobody came, the log shows what happened.

## Do the sum before you buy

Count after-hours and missed calls for a month. Say you miss 20 calls a month outside business hours, six are emergencies, and four of those callers find another tradie. If an emergency job is worth $300 in profit, that’s $1,200 a month, and a $1,999 set-up pays for itself in about seven weeks, before call charges. Those figures are made up.

Many call statistics online come from answering services and phone companies. Your own call log is better evidence.

## Calls, recordings and privacy

If calls are recorded, tell callers at the start. Recording rules differ between states, and [Sprintlaw](https://sprintlaw.com.au/articles/business-call-recording-laws/), an Australian law firm, recommends telling callers before recording starts. The [OAIC’s small business guidance](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business) explains when the Privacy Act applies to customer details. This is general information, not legal advice.

For road safety, tradies shouldn’t read messages while driving. The [Queensland Government’s vehicle safety pages](https://www.qld.gov.au/transport/vehicle-safety) are a starting point for safe driving rules. Dispatch messages should wait until the tradie can pull over.

## Connecting to your job system

Our [AI voice receptionist](/services/ai-voice-receptionist) answers calls, books into a calendar and passes urgent calls to a person. If you use job management software, tell us what you use and we’ll check how it connects before you pay for anything.

## What it costs

The $249 demo answers as your business, using your service area, hours and common questions. The $1,999 set-up answers one line after hours or when you’re busy, books jobs and contacts the on-call tradie. The $10,000 build covers several lines, connects your job system and handles up to 40 types of call. All prices are one-off and include GST. See [all prices](/pricing).

## Who it suits

It suits a plumbing or electrical business that takes emergency work, has an on-call roster, and misses calls while on the tools or after hours. That’s the $1,999 set-up for one line. A business with several crews, lines or regions would need the $10,000 build.

## When to skip it

Skip it if you don’t offer emergency or after-hours work, and a clear voicemail is enough. Skip it too if nobody can keep the on-call roster current, because dispatch only works if the right person is listed.

## Before you switch it on

- Write the safety questions and the calls that must go to a person or 000
- Set the on-call roster and the back-up if the first person doesn’t respond
- Decide what the dispatch message includes
- Agree the greeting, including that it’s an AI and whether calls are recorded
- Test with calls about a burst pipe, a gas smell, a quote and an angry customer

## Frequently asked questions

### Can it tell callers how to fix a problem?
No. It shouldn’t give repair advice. It records details, gives approved safety messages and contacts your team.

### What happens if the on-call tradie doesn’t answer?
It should try the next person on your list after a set time, and alert the owner if nobody responds.

### Can it tell an emergency from a routine job?
It can follow rules you set, based on the caller’s answers. Your licensed tradies should write and review those rules.

### Does it work after hours and on weekends?
Yes. It can answer at any hour, including public holidays.
`),
};
