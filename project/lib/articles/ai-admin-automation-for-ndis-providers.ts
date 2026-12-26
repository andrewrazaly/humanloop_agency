import { article } from "../markdown";
import type { Post } from "../posts";

export const ndis: Post = {
  slug: "ai-admin-automation-for-ndis-providers",
  title: "AI admin automation for NDIS providers: enquiries, rosters and paperwork",
  summary: "NDIS providers spend hours on enquiries, service agreements and notes. Here’s what AI can prepare, and what must stay with people.",
  published: "2027-04-13",
  updated: "2026-12-26",
  service: { label: "Our workflow automation", href: "/services/workflow-automation" },
  ...article(`
AI admin automation for NDIS providers can reply to enquiries, draft service agreements from your templates, sort incoming documents and prepare notes for staff to check. It shouldn’t make decisions about a participant’s supports. With us, one small automation costs $249 and one whole process costs $1,999, once, including GST. Software and AI usage costs are extra.

## Admin takes time away from participants

Providers deal with enquiries from participants, families and support coordinators, plus service agreements, rosters, progress notes and invoices. Much of it is repeated work.

[Workflow automation](/services/workflow-automation) connects the tools you already use so routine steps happen in order, with a person asked when it matters.

We haven’t found an independent Australian figure for admin hours in NDIS providers. Software companies publish time-saving claims, but they sell the software. Measure your own week.

## Count your own admin hours

For two weeks, note time spent on enquiry replies, agreements, document sorting and notes. Keep it rough.

Then do the sum. Say admin takes 12 hours a week, and automation saves four. At $45 an hour, that’s $180 a week, so a $1,999 set-up takes about 11 weeks to pay for itself, before software costs. Those figures are made up. If admin takes two hours a week, leave it.

## What AI can prepare

| Task | What AI can do | Where a person stays |
|---|---|---|
| New enquiry | Draft a reply with your services and next steps | Approve the reply |
| Service agreement | Draft from your template and the agreed details | Check and sign |
| Incoming documents | Sort plans, referrals and invoices into folders | Check anything unclear |
| Progress notes | Tidy notes written by staff | Staff confirm accuracy |
| Roster changes | Suggest cover from availability | Coordinator decides |
| Decisions about supports | No | Always a person |

## The Code of Conduct still applies

The [NDIS Quality and Safeguards Commission](https://www.ndiscommission.gov.au/rules-and-standards/ndis-code-conduct) says the NDIS Code of Conduct requires providers and workers to respect the privacy of people with disability, and to support their rights to self-determination and decision-making. Automation shouldn’t make choices for participants.

The [NDIS](https://www.ndis.gov.au/providers/working-provider/provider-responsibilities/what-are-responsibilities-provider) sets out what providers are responsible for, including keeping accurate records and invoicing after a support is delivered. Check current requirements before changing how you handle participant information. This is general information, not legal advice.

## Participant information is sensitive

NDIS records often include health information. The [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business) says health service providers are covered by the Privacy Act whatever their turnover. Check whether that applies to your organisation.

The OAIC’s [AI guidance](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) says organisations should check who can access personal information put into an AI product. Limit access to staff who need it, and don’t paste participant details into public AI tools.

## Keep participants in the loop

If AI helps draft notes or replies, consider telling participants and families how it’s used. People should still be able to speak to a person.

## What it costs

- **$249** gets you one small automation, with two tools connected.
- **$1,999** covers one whole process, with up to five tools connected and one approval step.
- **$10,000** joins up the main admin of the organisation, with up to six connected processes.

All prices are one-off and include GST. See [all prices](/pricing).

## Start with enquiries, not participant records

Enquiry replies are a lower-risk place to start than progress notes or agreements, because they mostly use public information about your services. Once your team is comfortable checking those drafts, you can look at paperwork that includes participant details.

Roster changes are another common time drain. AI can suggest workers who are available and have the right skills, but the coordinator should make the final decision, especially where a participant prefers certain workers.

Families and support coordinators often ask the same questions about availability, service areas and how to start. Write approved answers for those questions before you automate replies, so drafts are consistent.

Keep a log of drafts and approvals. If a participant or family questions a document, the log shows who checked it.

Service agreements are worth checking closely. A draft can carry over old details from a template, such as dates or rates, so the person approving it should compare it with what was agreed with the participant.

Ask staff which admin task they most often redo because of missing details. That task is often a good first candidate, because the gaps show what the automation should flag.

## Who it suits

It suits a small or medium provider with regular enquiries and repeated paperwork, and a coordinator who can check drafts. That’s the $1,999 set-up. A provider with several sites or many connected processes would need the $10,000 build.

## When to skip it

- **Your provider software already automates the step.** Check its features first.
- **Your templates aren’t consistent.** Fix the templates before automating them.
- **Nobody can review drafts.** Agreements and notes need checking.

## Before you switch it on

- Pick one admin task that happens every week
- Gather your templates and approved wording
- Decide who approves drafts
- Check where participant information is stored and who can see it
- Test on past examples with details removed

## Frequently asked questions

### Can AI write progress notes?
It can tidy notes staff write. Staff should check them, because they’re records of supports delivered.

### Can it talk to participants by phone?
It can take messages and answer simple questions. Conversations about supports should go to a person.

### Is participant information safe in AI tools?
It depends on the tool and how it’s set up. Check where data is stored and who can access it.

### Do we need to tell participants?
We’d recommend being open about it. Check your obligations with the NDIS Commission.
`),
};
