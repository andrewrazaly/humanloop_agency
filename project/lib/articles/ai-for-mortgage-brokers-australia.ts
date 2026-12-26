import { article } from "../markdown";
import type { Post } from "../posts";

export const brokers: Post = {
  slug: "ai-for-mortgage-brokers-australia",
  title: "AI for mortgage brokers in Australia: faster replies, document chasing and where to stop",
  summary: "Brokers lose time chasing documents and replying to enquiries. Here’s what AI can prepare, and the credit advice that must stay with you.",
  published: "2027-04-08",
  updated: "2026-12-26",
  service: { label: "Our lead management", href: "/services/lead-management" },
  ...article(`
AI for mortgage brokers can reply to new enquiries quickly, chase missing documents, book appointments and prepare file notes for the broker to check. It shouldn’t recommend a loan or give credit advice. With us, reply drafts for your five most common enquiries cost $249, and every web enquiry read, sorted and drafted costs $1,999, once, including GST. Software and AI usage costs are extra.

## Enquiries arrive when you’re with a client

A broker’s day is full of appointments, lender calls and paperwork. New enquiries from the website or referrals often wait until the evening. Document collection can take days of reminders.

[Lead management](/services/lead-management) can read each enquiry, sort it, draft a reply and offer meeting times from your calendar. You choose which replies it can send alone.

We haven’t found an independent Australian figure for how many broker enquiries go cold. Lead generation and software companies publish figures, but they sell those services. Check your own enquiry records.

## Count your own enquiries for a month

Look at last month’s enquiries. Note how long each waited for a first reply, and how many never booked a meeting.

Then do the sum. Say you received 30 enquiries, ten waited more than a day, and two of those ten went to another broker. If a settled loan earns you $2,000, and one of those two would have settled, that’s $2,000. Those figures are made up. If you reply within the hour already, speed isn’t your problem.

## What AI can prepare, and what stays with you

| Task | What AI can do | What the broker does |
|---|---|---|
| New enquiry | Sort it and draft a reply with meeting times | Approve the reply |
| Document checklist | Send your standard list for that loan type | Confirm what’s needed |
| Missing documents | Draft polite reminders | Approve, or allow routine reminders |
| File notes | Summarise emails and calls | Check and correct |
| Loan recommendation | No | Always the broker |
| Questions about rates or approval | Take a message | Answer personally |

## Credit advice stays with the broker

Choosing a loan is a financial decision. The [ACCC](https://www.accc.gov.au/business/artificial-intelligence-ai-and-consumer-law) says people shouldn’t rely only on AI for important decisions, including financial commitments. An AI assistant should not tell a client which loan suits them.

[ASIC](https://www.asic.gov.au/for-finance-professionals/credit-licensees/) regulates credit licensees, and [Moneysmart](https://moneysmart.gov.au/home-loans) has information for people comparing home loans. Check your licensee’s rules on AI and outsourcing before you start. This is general information, not legal advice.

## Client documents are sensitive

Payslips, bank statements and tax returns contain a lot of personal information. The [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) says organisations adopting AI products should check who will have access to personal information put into them, and where it’s stored.

Ask clients to upload documents through a secure portal rather than email where you can. Don’t paste client documents into public AI tools.

## Reminders and consent

Reminders about documents for an application the client started are part of that service. Promotions are different. The [ACMA](https://www.acma.gov.au/avoid-sending-spam) says marketing messages need consent, must identify the sender and must make it easy to unsubscribe. This is general information, not legal advice.

## What it costs

- **$249** gets you reply drafts for your five most common enquiries.
- **$1,999** reads, sorts and drafts replies to every web enquiry, with two follow-ups for people who go quiet.
- **$10,000** connects forms, email, phone and social, and follows up up to eight types of enquiry.

All prices are one-off and include GST. See [all prices](/pricing).

## Keep a record of what was drafted

Keep the drafts the AI prepared and the replies that were sent. If a client later says they were told something, the record shows what went out and who approved it.

Review the drafts each week for the first month. If you keep rewriting the same kind of reply, change the instructions or the template rather than fixing each one by hand.

Settlement dates and finance deadlines can be urgent. Make sure enquiries that mention a deadline are flagged for you, rather than waiting in the normal queue.

Brokers also get enquiries from people who aren’t ready to apply. The AI can draft a helpful reply that offers a call later, rather than pushing for documents. You decide how those enquiries are followed up.

## Who it suits

It suits a broker or small brokerage that gets regular web or referral enquiries and can’t answer them quickly. That’s the $1,999 set-up, which covers web enquiries. Chasing documents is a separate process, and our [workflow automation](/services/workflow-automation) sets up one whole process for $1,999. A brokerage with several brokers and many lead sources would need the $10,000 build.

## When to skip it

- **Most of your work comes from repeat clients who call you directly.** There may be little to speed up.
- **Your aggregator or CRM already handles replies and document chasing.** Check those features first.
- **Your licensee doesn’t allow the tools you’d use.** Check before you buy.

## Before you switch it on

- Collect your five most common enquiry types and past replies
- Write your document checklist for each loan type
- Decide which replies need your approval
- Check your licensee’s rules and where client documents are stored
- Test with an enquiry that asks which loan is best

## Frequently asked questions

### Can AI recommend a loan?
No. It can collect information and prepare files, but loan recommendations stay with the broker.

### Can it connect to our CRM?
Often, yes. We check before you pay for anything.

### Will clients know a reply was drafted by AI?
You approve replies before they’re sent, so they go out in your name after you’ve checked them.

### Can it chase documents automatically?
It can draft reminders, set up as its own process rather than as part of the enquiry set-up. You decide whether routine reminders can go out without approval.
`),
};
