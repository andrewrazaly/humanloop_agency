import { article } from "../markdown";
import type { Post } from "../posts";

export const reminderCalls: Post = {
  slug: "ai-appointment-reminder-calls-australia",
  title: "AI appointment reminder calls in Australia: fewer no-shows, and the rules to follow",
  summary: "A reminder call can fill a gap that a text didn’t. Here’s how AI reminder calls work, how they differ from telemarketing, and how to test if they’re worth it.",
  published: "2027-03-23",
  updated: "2026-12-26",
  service: { label: "Our AI outbound calls", href: "/services/ai-outbound-calls" },
  ...article(`
AI appointment reminder calls are outbound calls made by an AI voice agent to confirm upcoming bookings, remind customers, and offer a new time if they need to change. They suit businesses where a missed appointment leaves a gap that can’t easily be filled. With us, a test call script costs $249 and one type of call running in your business costs $1,999, once, including GST. Call charges are extra.

## Texts are easy to ignore

Most booking systems can send an SMS reminder. Many customers read it and forget to reply. A phone call gets a clearer answer: yes, I’ll be there, or no, I need to move it.

[AI outbound calls](/services/ai-outbound-calls) can confirm tomorrow’s bookings, ask whether a time still suits, and tell you which slots have opened up. Your team then decides what to do with the gaps.

We haven’t found an independent Australian figure for no-show rates. Booking software companies publish figures, but they sell reminder tools. Count your own no-shows.

## Count your own no-shows for a month

Look back over last month’s bookings. Count appointments where the customer didn’t arrive and didn’t cancel, and estimate the profit lost on each.

Then do the sum. Say you had 12 no-shows last month, each worth $80 in profit, and reminder calls would have prevented four of them. That’s $320 a month, so a $1,999 set-up takes about six months to pay for itself, before call charges. Those figures are made up. If you had two no-shows, SMS reminders are probably enough.

## Reminder calls and telemarketing are different

A call to confirm an appointment someone booked is not the same as a call selling something. But a reminder that turns into an offer, such as “while you’re here, would you like to add a service?”, can start to look like marketing.

The [ACMA](https://www.acma.gov.au/do-not-call-register) manages the Do Not Call Register, which lets people reduce telemarketing calls. It says telemarketers can only call registered numbers if the person has given consent or the caller is exempt. Keep reminder calls about the booking, and get advice before adding offers. This is general information, not legal advice.

In December 2026 the ACMA [opened consultation on proposed changes](https://www.acma.gov.au/articles/2026-12/acma-invites-views-telemarketing-and-research-call-standards) to the rules for telemarketing and research calls. The current standard expires on 1 April 2027 unless it’s remade, so check the rules in force before you start.

## What a good reminder call sounds like

| Part of the call | What the AI says or does |
|---|---|
| Opening | Says it’s an AI assistant calling for your business |
| Purpose | Confirms the date and time of the booking |
| Answer | Records confirmed, changed or cancelled |
| Change | Offers free times if connected, or takes a request |
| Opt-out | Notes if the customer doesn’t want calls |
| Handover | Passes questions it can’t answer to your team |

Keep calls short. Say who is calling, confirm the booking, and end.

## Recording and privacy

Recording rules differ between states. [Sprintlaw](https://sprintlaw.com.au/articles/business-call-recording-laws/), an Australian law firm, recommends telling callers before recording starts. For outbound calls, that means saying at the start if the call is recorded.

The [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) says privacy obligations cover personal information put into an AI system and what comes out, where the Privacy Act applies. Don’t include health or other sensitive details in a reminder. This is general information, not legal advice.

## What it costs

- **$249** gets you a test call script you can listen to, with a demo that rings your own phone.
- **$1,999** runs one type of call, such as confirmations or reminders, with one calendar or CRM connected.
- **$10,000** runs several types of call, with waitlist filling and live transfers.

All prices are one-off and include GST. See [all prices](/pricing).

## Voicemail and wrong numbers

Some reminder calls will reach voicemail, and a few will reach the wrong person. Decide what the AI leaves on voicemail. A short message with your business name and a number to call back is usually enough. It shouldn’t leave booking details on a voicemail that someone else might hear.

If the person who answers says it’s the wrong number, the AI should apologise, end the call and flag the number for your team to check.

Calls should also go out at reasonable times. A reminder at 7am or 9pm can annoy customers, even if it’s useful.

## Who it suits

It suits a business with regular bookings, a real cost when customers don’t show, and customers who don’t always reply to texts. That’s the $1,999 set-up. A business that also wants waitlist filling or several call types would need the $10,000 build.

## When to skip it

- **Your SMS reminders already get replies.** Check before adding calls.
- **Your customers dislike phone calls.** Some people find unexpected calls annoying, even reminders.
- **No-shows are rare.** The savings won’t cover the set-up.

## Before you switch it on

- Decide how far ahead calls go out, such as the day before
- Write the script, including that it’s an AI and whether the call is recorded
- Keep offers and promotions out of reminder calls
- Record customers who don’t want calls
- Listen to 20 test calls, including voicemail and wrong numbers

## Frequently asked questions

### What if the customer doesn’t answer?
It can leave a short message if you want, or mark the booking for a text reminder.

### Can it reschedule the booking?
It can offer free times if it’s connected to your calendar, or take a request for your team.

### Can it call from our number?
Often, yes. We check with your phone provider before you pay for anything.

### Is it okay to call customers about their booking?
A reminder about a booking they made is different from telemarketing, but keep it to the booking and check the current rules.
`),
};
