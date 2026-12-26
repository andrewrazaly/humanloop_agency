import { article } from "../markdown";
import type { Post } from "../posts";

export const restaurants: Post = {
  slug: "ai-phone-answering-for-restaurants",
  title: "AI phone answering for restaurants: bookings, large groups and allergy questions",
  summary: "Service starts, the phone rings and nobody can leave the floor. Here’s what an AI can book for a restaurant, and the questions it should hand to a person.",
  published: "2027-02-25",
  updated: "2026-12-26",
  service: { label: "Our AI voice receptionist", href: "/services/ai-voice-receptionist" },
  ...article(`
An AI phone assistant for a restaurant answers calls during service, when nobody can leave the floor. It takes bookings, changes and cancellations, answers questions about hours, menus and parking from information you’ve approved, and passes large groups, events and allergy questions to your team. With us it costs $249 for a demo or $1,999 for one line, once, including GST. Call charges are extra.

## The phone rings when the room is full

Friday at 7pm is when people ring to book, and it’s also when your staff are busiest. A ringing phone at the pass doesn’t get answered. Some callers book online instead. Others give up.

An [AI voice receptionist](/services/ai-voice-receptionist) can answer every call, or only the ones nobody picks up after a few rings. It checks your booking rules, offers a time, and sends a confirmation.

We haven’t found an independent Australian figure for how many restaurant calls go unanswered. The figures that show up tend to come from booking platforms and phone companies, which have something to sell. We sell AI phone answering too, so measure your own calls.

## Count your own calls for two weeks

Check your call log after each busy service, or once a week. Count missed calls between 5pm and 9pm, and at lunch. Ring back unknown numbers and note which were bookings, which were questions, and which were suppliers.

Then do the sum. Say you miss 20 calls a week during service, half are booking requests, and three of those would have booked a table of two. If each booking leaves $40 in profit, that’s $120 a week, so a $1,999 set-up takes about 17 weeks to pay for itself, before call charges. Those figures are made up. If you already take most bookings online, your missed calls may be mostly questions.

## Bookings, changes and the calls that need a person

Most restaurant calls are simple. The ones that aren’t should go to staff.

| The call | What the AI does | What your team gets |
|---|---|---|
| Table for two on Saturday | Checks availability and books within your rules | A booking and a confirmation |
| Change or cancel a booking | Finds the booking and updates it | The updated booking |
| Party of 14 | Takes the details and says the team will confirm | A message for the manager |
| “Do you have gluten-free options?” | Reads your approved menu information, and offers a call from staff | A message if they want to talk |
| Private function or set menu | Takes the details | A message for events |
| Complaint about a meal | Takes a message and doesn’t offer refunds | A message marked for the manager |

## Allergy questions need care

An allergy answer can hurt someone if it’s wrong. The AI should only repeat what your kitchen has approved, and it should never promise that a dish is free of an allergen.

[Food Standards Australia New Zealand](https://www.foodstandards.gov.au/business/food-safety) publishes food safety information for food businesses. Your own allergen procedures still decide what staff tell customers. A good set-up has the AI say something like: “I’ll get someone from the kitchen to call you about allergies.”

## Prices, surcharges and special days

Restaurants often add a surcharge on public holidays. The [ACCC](https://www.accc.gov.au/business/pricing/price-displays) says a business that charges a surcharge, including for weekends or public holidays, must follow the rules about displaying it, and lists AI tools as one way prices are communicated. If the AI mentions prices or deposits, they must match what you charge. This is general information, not legal advice.

If you serve alcohol, your licence conditions still apply to everything else you do. [Business Queensland](https://www.business.qld.gov.au/industries/hospitality-tourism-sport/liquor-gaming/liquor) explains liquor licensing obligations in Queensland.

## What it costs

- **$249** gets you a demo that answers as your restaurant.
- **$1,999** answers your phone during service or after hours, books into one booking calendar and passes special requests to staff.
- **$10,000** covers several venues or lines and connects your booking platform.

All prices are one-off and include GST. See [all prices](/pricing).

## Who it suits

It suits a single restaurant or café that takes bookings by phone and misses calls during service. That’s the $1,999 set-up. A group with several venues, or one that wants its booking platform connected, would need the $10,000 build.

## When to skip it

- **You don’t take bookings.** If you’re walk-in only, most calls are questions a clear website can answer.
- **Almost all bookings come through an app.** Check your call log before paying for phone cover.
- **Your bookings depend on judgement.** If you juggle tables by hand each night, let the AI take requests and have staff confirm.

## Before you switch it on

- Write down booking rules: maximum party size, sitting times, deposits
- Give it approved answers for menu, dietary and parking questions
- Decide which calls go to a person, including allergies and complaints
- Add public holiday hours and surcharges
- Ring it on a Friday night with background noise and a large group request

## Frequently asked questions

### Can it stop double bookings?
Only if it can see your live availability. If it can’t connect to your booking system, it takes requests and your team confirms them.

### Can it take deposits?
It can explain your deposit policy. Taking payment over the phone is a separate decision, and we’d talk it through first.

### What about callers who don’t speak much English?
It can struggle, so it should offer to take a message or transfer to staff.

### Can it answer for more than one venue?
Yes, on the $10,000 build, which covers several numbers or locations.
`),
};
