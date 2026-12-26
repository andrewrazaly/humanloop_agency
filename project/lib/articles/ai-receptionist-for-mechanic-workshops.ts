import { article } from "../markdown";
import type { Post } from "../posts";

export const mechanics: Post = {
  slug: "ai-receptionist-for-mechanic-workshops",
  title: "AI receptionist for mechanic workshops: bookings, quotes and ‘is my car ready?’",
  summary: "Your hands are in an engine bay and the phone is ringing in the office. Here’s what an AI can take down, and what should wait for you.",
  published: "2027-02-23",
  updated: "2026-12-26",
  service: { label: "Our AI voice receptionist", href: "/services/ai-voice-receptionist" },
  ...article(`
An AI receptionist for a mechanic workshop answers the phone when you’re under a car or the office is empty. It books services, takes the make, model, rego and problem for a quote, answers questions about hours and prices you’ve approved, and takes messages from customers asking if their car is ready. With us it costs $249 for a demo or $1,999 for one line, once, including GST. Call charges are extra.

## Why workshop phones ring out

Many small workshops don’t have a full-time person on the desk. The owner answers between jobs, with dirty hands and a hoist running. Calls go to voicemail, and some callers ring the next workshop.

We couldn’t find a reliable independent figure for missed calls in Australian workshops. The numbers that appear in searches tend to come from phone system and answering service companies. We sell AI receptionists, so don’t take our word for it either. Your call log is the better source.

## Count your own calls for two weeks

Look at your missed calls each Friday. Ring back the numbers you don’t know and write down which were bookings, which were quote requests, which were customers chasing a car, and which were parts suppliers.

Then do the sum. Say you miss ten calls a week, three are new bookings, and one of those three would have gone ahead. If a service leaves you $120 in profit, that’s $120 a week, and a $1,999 set-up takes about 17 weeks to pay for itself, before call charges. Those figures are made up. If most missed calls are suppliers, the sum will look very different.

## What it handles well

Workshop calls are often short and repetitive, which suits an AI. The trick is to collect the right details so you can call back with an answer, rather than having the AI guess.

| The call | What the AI does | What you get |
|---|---|---|
| Book a logbook service | Takes the car, rego, preferred day and a contact number | A booking or a request to confirm |
| Quote for brakes or a clutch | Takes the make, model, year and symptoms | A message with the details |
| “Is my car ready?” | Takes a message, or reads a status you’ve entered if connected | A message, or the status given |
| Breakdown or car not safe to drive | Marks it urgent and puts the call through | A live call |
| Warranty or complaint about a repair | Takes a message for you | A message marked for you |
| Parts supplier | Takes a message | A line in the log |

## Don’t let it quote what it can’t see

A price for a logbook service on a common model can be fixed. A price for “a noise when I brake” can’t. Give the AI your fixed prices and tell it to take details for everything else.

The [ACCC](https://www.accc.gov.au/business/pricing/price-displays) says businesses must communicate clear and accurate prices before a customer books or buys, and lists AI tools among the ways prices are communicated. If the AI quotes a price, it has to be one you’ll honour, including GST and any unavoidable fees. This is general information, not legal advice.

Customers also have rights when a repair goes wrong. The ACCC’s page on [repair, replace, refund and cancel](https://www.accc.gov.au/consumers/problem-with-a-product-or-service-you-bought/repair-replace-refund-cancel) explains consumer guarantees for services. Complaints about work should go to you, not be argued by a bot.

## Roadworthy and safety questions

Some callers ask whether a car is safe to drive, or about inspections. The AI shouldn’t make that call. The [Queensland Government’s vehicle safety pages](https://www.qld.gov.au/transport/vehicle-safety) are a useful reference for owners, but a question about a specific car belongs with a mechanic.

## Getting bookings into your system

Our [AI voice receptionist](/services/ai-voice-receptionist) books into one calendar on the $1,999 set-up. If you want bookings written into your workshop software, that’s part of the $10,000 build. Tell us what you use and we’ll check how it connects before you pay for anything.

## What it costs

- **$249** gets you a demo that answers as your workshop.
- **$1,999** answers your phone when you’re busy or closed, books into one calendar and passes urgent calls to you.
- **$10,000** covers several lines and connects your job or booking system.

All prices are one-off and include GST. See [all prices](/pricing) and our guide to [AI receptionist costs in Australia](/blog/ai-receptionist-cost-australia).

## Who it suits

It suits an owner-operated workshop with one line, where the person who answers the phone is also the person fixing cars. That’s the $1,999 set-up. A workshop with several sites or a connected job system would need the $10,000 build.

## When to skip it

- **You have someone on the desk all day.** You might only need after-hours cover.
- **Most of your work comes from fleet accounts that email.** The phone may not be where jobs are lost.
- **You can’t check messages daily.** A booking request that sits for two days is still a lost booking.

## Before you switch it on

- List the services with fixed prices, and the ones that need a look first
- Decide how it answers “is my car ready?” if it can’t see your system
- Write down what counts as urgent, such as a car that isn’t safe to drive
- Decide the greeting, including that it’s an AI
- Ring it from a noisy workshop and interrupt it halfway through

## Frequently asked questions

### Can it tell customers if their car is ready?
Only if it can see a status you’ve entered. Otherwise it takes a message and you call back.

### Can it book a courtesy car or pick-up?
It can take the request and note it. Whether you offer it is up to you, and your team confirms.

### Will it understand rego numbers?
It reads them back to check. Letters like B, D and P can still be confused on a bad line, so the summary shows what it heard.

### Can I keep my number?
Yes. Calls forward from your existing number after a few rings, after hours, or always.
`),
};
