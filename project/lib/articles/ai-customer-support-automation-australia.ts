import { article } from "../markdown";
import type { Post } from "../posts";

export const customerSupport: Post = {
  slug: "ai-customer-support-automation-australia",
  title: "AI customer support automation in Australia: triage, drafted replies and escalation",
  summary: "Support inboxes fill up with the same questions. Here’s how AI can sort tickets and draft replies, when a person must step in, and how to test it on your own tickets.",
  published: "2026-12-28",
  updated: "2026-12-28",
  service: { label: "Our AI customer support", href: "/services/ai-customer-support" },
  ...article(`
AI customer support automation sorts incoming tickets by topic and urgency, drafts replies from your approved policies, and passes complaints, refunds and unusual cases to a person. It’s back-office help for your support inbox, not a chat window on your website. With us, it costs $249 to review 100 of your tickets, or $1,999 for drafted replies on your top five topics, once, including GST.

## The support inbox is mostly repeats

Most small support teams answer the same questions again and again: where is my order, how do I change a booking, can I get a copy of my invoice. Each one takes a few minutes to read, look up and answer.

The harder tickets are fewer but take longer: complaints, refund requests, damaged goods and angry customers. Those need judgement, and they’re where automation should stop and hand over.

## Count your own tickets for a month

Export last month’s tickets from your helpdesk or shared inbox. Sort them by topic, and mark each as routine, needs a lookup, or needs judgement. Note how long routine tickets take on average.

Then do the sum. Say you get 400 tickets a month, 250 are routine, and each takes four minutes. That’s about 17 hours a month. If drafted replies cut the handling time on routine tickets by half, you save about eight hours a month. At $40 an hour, that’s $320 a month, and a $1,999 set-up pays for itself in about six months. Those figures are made up. If most of your tickets need judgement, the saving is smaller.

Be careful with vendor claims about “deflection rates”. Many come from helpdesk companies, and a ticket that was closed without solving the problem isn’t a success.

## How triage, drafts and escalation fit together

| Ticket type | What AI does | Who replies |
|---|---|---|
| Order status or delivery question | Looks up the order and drafts a reply | A person approves, or it sends if you’ve allowed it |
| How-to question | Drafts an answer from your help articles | A person approves |
| Change or cancellation request | Drafts the reply and flags any fee | A person approves |
| Refund or faulty product | Summarises the case and flags it | A person decides |
| Complaint or legal threat | Marks it urgent and passes it on | A manager or owner |
| Angry or distressed customer | Passes it to a person with a summary | A person |

Draft first, send later. Starting with drafts lets your team see where the AI is right and where it isn’t, before any customer sees an automatic reply.

## Consumer law applies to what support says

A drafted reply is still your business speaking. The [ACCC’s guidance on AI and consumer law](https://www.accc.gov.au/business/artificial-intelligence-ai-and-consumer-law) explains that businesses are responsible for what their AI tools tell customers. A reply that wrongly says “no refunds” can cause real trouble.

The ACCC’s page on [repair, replace, refund](https://www.accc.gov.au/consumers/problem-with-a-product-or-service-you-bought/repair-replace-refund-cancel) sets out consumer guarantees. Make sure your approved support policies match them, because the AI will repeat whatever policy you give it. This is general information, not legal advice.

Support tickets also contain personal information. The [OAIC’s small business guidance](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business) explains when the Privacy Act applies, so check where ticket data is processed and stored. Its [guidance on commercially available AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) covers putting personal information into AI tools.

## Where it sits next to chatbots

A website chatbot answers visitors while they’re on your site. Support automation works on tickets that have already arrived by email, form or helpdesk. Some businesses use both, with the chatbot handling simple questions and the support inbox handling everything else. Our [AI customer support](/services/ai-customer-support) service focuses on the inbox, and [AI chatbots](/services/ai-chatbots) covers the website.

## What it costs

The $249 review looks at 100 of your tickets and shows which topics could be drafted. The $1,999 set-up drafts replies for your top five topics. The $10,000 build sorts and drafts across the whole support inbox. All prices are one-off and include GST. See [all prices](/pricing).

## Measure quality, not just speed

Faster replies are only useful if they’re right. Track a few simple numbers before and after: the share of drafts approved without changes, the share edited, and the share rejected. If staff rewrite most drafts on a topic, the approved answer for that topic needs work, or the topic should go straight to a person.

Also watch repeat contacts. If customers write back because the first reply didn’t answer them, the ticket wasn’t really resolved. A monthly sample of 20 closed tickets, read by someone who knows the products, will show problems that averages hide.

## Who it suits

It suits a business with a steady flow of support email, where a few topics make up most tickets and someone can approve drafts each day. That’s the $1,999 set-up. A larger support team with several channels would look at the $10,000 build.

## When to skip it

Skip it if you get only a handful of tickets a week, or if most tickets are complaints and disputes that need a person anyway. Skip it too if your policies are out of date, because the drafts will repeat them.

## Before you switch it on

- Export a month of tickets and sort them by topic
- Update your refund, returns and warranty policies so they match consumer law
- Decide which topics can be drafted, and which always go to a person
- Start with drafts only, and review them daily for two weeks
- Check where ticket data is processed and stored

## Frequently asked questions

### Will AI reply to customers without us?
Not unless you allow it. Every new workflow starts with a person approving each message, and you can change that one step at a time.

### Is this the same as a chatbot?
No. A chatbot talks to visitors on your website. Support automation sorts and drafts replies for tickets in your inbox or helpdesk.

### Can it handle refund requests?
It can summarise the request and draft a reply, but a person should decide refunds and complaints.

### Does it work with our helpdesk?
Often, if the helpdesk allows access. We check before you pay for anything.
`),
};
