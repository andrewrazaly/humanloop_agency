import { article } from "../markdown";
import type { Post } from "../posts";

export const executiveAssistant: Post = {
  slug: "ai-executive-assistant-for-founders",
  title: "AI executive assistant for founders: inbox, calendar and the morning list",
  summary: "Founders lose the first hour of the day to email. Here’s what an AI executive assistant can sort, draft and prepare, and what it should never send on its own.",
  published: "2026-12-28",
  updated: "2026-12-28",
  service: { label: "Our AI executive assistant", href: "/services/ai-executive-assistant" },
  ...article(`
An AI executive assistant for founders sorts your inbox, drafts replies, manages calendar requests and prepares a short list for the day. It works from rules you set, and a person approves anything that goes out until you decide otherwise. With us, it costs $249 to set up your inbox rules in one session, or $1,999 for an assistant for one person, once, including GST.

## The founder’s inbox is a queue of other people’s priorities

A founder’s inbox mixes customer questions, supplier invoices, staff requests, meeting invites and newsletters. Some need an answer today. Many don’t need the founder at all.

The cost is attention. Every time you open the inbox to check one thing, you read five others. An assistant helps most when it separates what needs you from what doesn’t, before you look.

## Count where your time goes for one week

For five working days, note how long you spend in email and calendar admin, and sort each item into three piles: needs me, someone else could handle it, and didn’t need anyone. Do it roughly, in a notebook or a spreadsheet.

Then do the sum. Say you spend 90 minutes a day on inbox and calendar admin, and half of that is sorting and drafting that an assistant could prepare. That’s about 3.75 hours a week. If your time is worth $120 an hour to the business, that’s $450 a week, and a $1,999 set-up pays for itself in about five weeks. Those figures are made up. If most of your inbox genuinely needs your judgement, the saving will be much smaller.

Be wary of productivity claims from assistant apps. Many come from the companies selling them, and “hours saved” is rarely measured the same way twice.

## What it can prepare, and what stays with you

| Task | What the assistant does | What you do |
|---|---|---|
| Morning inbox sort | Groups mail into needs you, can wait, and for someone else | Read the short list |
| Routine replies | Drafts answers from your past replies and rules | Approve, edit or reject |
| Meeting requests | Suggests times from your calendar rules | Confirm anything unusual |
| Daily brief | Lists today’s meetings, open replies and deadlines | Decide priorities |
| Invoices and receipts | Files them and flags due dates | Approve payments |
| Sensitive mail, such as staff or legal matters | Flags it for you without drafting | Handle it yourself |

The last row matters. An assistant that drafts a reply to a staff complaint or a legal letter can get the tone badly wrong. Mark those senders or topics as “flag only”.

## Rules beat cleverness

The assistant is only as good as the rules you give it. Start with ten rules you already follow without thinking, such as “anything from the bank goes to accounts” or “customer complaints come to me the same day”. Add rules when you reject a draft and say why.

Our [AI executive assistant](/services/ai-executive-assistant) is set up this way: your rules first, then drafts for you to approve. If your team also needs answers from company documents, an [AI knowledge base](/services/ai-knowledge-base) can sit alongside it.

## Your inbox holds other people’s information

Your email contains customer details, staff matters and supplier terms. The [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business) explains when the Privacy Act applies to small businesses, and its [guidance on commercially available AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) covers putting personal information into AI tools.

Before connecting an assistant, check which mailboxes it can read, whether it can send, where data is processed, and whether your emails are used to train models. Give it access to what the job needs and nothing more. This is general information, not legal advice.

Email accounts are also a common target for scams. The [business cyber security](https://business.gov.au/online-and-digital/cyber-security/cyber-security-and-your-business) guidance on business.gov.au is a good checklist for protecting accounts with multi-factor authentication and careful access.

## What it costs

The $249 session sets up your inbox rules. The $1,999 set-up builds an assistant for one person, sorting mail, drafting replies and preparing the day. The $10,000 build sets up assistants for a leadership team. All prices are one-off and include GST. Software and AI usage are paid to those providers. See [all prices](/pricing).

## Who it suits

It suits a founder or owner who spends more than an hour a day on email and calendar admin, and who can spend a little time each week reviewing drafts. That’s the $1,999 assistant for one person. A leadership team that wants shared rules and several assistants would need the $10,000 build.

## When to skip it

Skip it if your inbox is small and you already clear it in 15 minutes a day. Skip it too if most of your mail is sensitive, such as legal, medical or HR matters, where a draft reply carries more risk than it saves time.

## Before you switch it on

- Write your first ten inbox rules, including senders or topics that are “flag only”
- Decide which mailboxes and calendars it can read, and whether it can send at all
- Check where data is processed and whether it’s used for training
- Turn on multi-factor authentication for the connected accounts
- Review every draft for two weeks and turn each correction into a rule

## Frequently asked questions

### Will it send emails without me?
Not unless you tell it to. Every new workflow starts with a person approving each message, and you can change that one step at a time.

### Does it work with Gmail and Outlook?
Yes. Gmail and Outlook are among the tools we commonly connect. If you use something else, we’ll check before you pay.

### Can it manage my calendar?
It can suggest times, draft replies to meeting requests and prepare your daily brief. You confirm anything unusual.

### Is my email used to train AI models?
That depends on the tools used. Ask any provider, including us, and check the terms before connecting your inbox.
`),
};
