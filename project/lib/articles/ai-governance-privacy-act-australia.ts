import { article } from "../markdown";
import type { Post } from "../posts";

export const governance: Post = {
  slug: "ai-governance-privacy-act-australia",
  title: "AI governance for small business: a one-page policy and the privacy rules",
  summary: "Your staff are probably using AI already. Here’s a one-page policy you can copy, and the Australian privacy rules to check, including the December 2026 change.",
  published: "2026-12-28",
  updated: "2026-12-28",
  service: { label: "Our AI consulting and audits", href: "/services/ai-consulting" },
  ...article(`
AI governance for a small business comes down to four things: a list of approved tools, a rule about what never goes into them, a person who signs off the risky work, and privacy wording that matches what you do. It fits on a page. With us, a one-hour call and plan costs $249, and an audit of one team, with a two-page AI policy for staff, costs $1,999, once, including GST.

## Start by asking what people use now

Before you write a rule, ask your team which AI tools they use and what for. Promise nobody’s in trouble. You’ll probably hear about a free chatbot, a note-taker in meetings and something built into software you already pay for.

A ban tends to push it out of sight. An approved tool that works gives people a reason to stop using the others.

## A one-page policy you can copy

1. **Use these tools.** List them. Anything else, ask first.
2. **Never paste in** passwords, tax file numbers, Medicare numbers, health records, bank details or a client’s confidential documents.
3. **Take names out** where you can. “A customer in Logan” is usually enough.
4. **Check it before you use it.** You’re responsible for what you send, not the tool.
5. **A person decides** on money, contracts, hiring, firing, complaints and anything about someone’s health.
6. **Say when it’s AI** if it’s talking to a customer or recording a meeting.
7. **Tell us if something goes wrong.** The sooner the better, and you won’t be blamed for speaking up.

Put a name and a review date at the bottom. Six months is reasonable.

## The rules to check

| The rule | Who it covers | What it means for AI |
|---|---|---|
| Privacy Act | Most businesses turning over more than $3 million, and some smaller ones, including health services | Limit what personal information goes in, and know where it’s stored |
| Automated decisions, from 10 December 2026 | Businesses covered by the Privacy Act | Your privacy policy must cover certain decisions that software makes, or has a big part in |
| Consumer law | Every business that sells to people | You answer for what your chatbot tells them |
| Recording laws | Anyone recording calls or meetings | Tell people before you start |

The OAIC, the privacy regulator, explains [which small businesses are covered](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business). It also has [guidance on using AI products with personal information](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products).

## What changed in December 2026

Since 10 December 2026, a business covered by the Privacy Act has to say more in its privacy policy if it uses software and personal information to make, or substantially help make, decisions that could significantly affect someone. The OAIC has a [fact sheet on the new rule](https://www.oaic.gov.au/__data/assets/pdf_file/0021/269013/APP-1.7-1.9-Transparency-Obligation-Fact-Sheet.PDF).

It isn’t only about AI. A scoring spreadsheet could count. If software helps you decide who gets a job, a loan or a service, read it and get advice. When we set up [recruitment admin](/services/ai-recruitment), the software sorts and a person decides.

This is general information, not legal advice.

## Four questions for any AI provider

Get the answers in writing:

- Do you train on what we put in?
- Where is it stored, and for how long?
- Who can see it?
- How do we delete it?

If they can’t answer, don’t give them customer information.

## What it costs with us

- **$249** is a one-hour call and a one-page plan.
- **$1,999** is an audit of one team: up to four interviews, a ranked list with risks and a two-page AI policy for staff.
- **$10,000** covers the whole business, with a privacy, security and vendor review and the first automation built.

You pay once, including GST. We’re not lawyers, so take the policy to yours. See [all prices](/pricing).

## When this is enough

If you’re a small team using AI to tidy up emails, the page above may be all you need. Get proper advice if you handle health, financial or legal records, or if software helps decide things about people.

For the approval side, read [five places an agent should stop](/blog/building-ethical-ai-responsible-automation-framework).

## Frequently asked questions

### Does the Privacy Act apply to a business under $3 million?
Often not, but there are exceptions. Health service providers are covered whatever their size, and so are some others. The OAIC’s small business page lists them.

### Can we use ChatGPT or Claude at work?
Yes, with a business plan and clear rules about what goes in. Read the provider’s terms on training and storage first, because free and paid plans can differ.

### Do we have to tell customers they’re talking to AI?
We always recommend it. People don’t like finding out later, and hiding it could mislead them.

### Who should be in charge of it?
One named person. In a small business that’s usually the owner or the office manager. They keep the tool list and answer questions.
`),
};
