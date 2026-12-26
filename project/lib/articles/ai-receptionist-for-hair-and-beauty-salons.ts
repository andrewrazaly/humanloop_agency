import { article } from "../markdown";
import type { Post } from "../posts";

export const salons: Post = {
  slug: "ai-receptionist-for-hair-and-beauty-salons",
  title: "AI receptionist for hair and beauty salons: bookings while you’re with a client",
  summary: "You can’t pick up the phone mid-colour. Here’s what an AI can book for a salon, how it handles cancellations, and when online booking is enough.",
  published: "2027-03-02",
  updated: "2026-12-26",
  service: { label: "Our AI voice receptionist", href: "/services/ai-voice-receptionist" },
  ...article(`
An AI receptionist for a hair or beauty salon answers the phone while you’re with a client. It books, moves and cancels appointments, tells callers which services you offer and the prices you’ve approved, and takes messages for anything unusual. With us it costs $249 for a demo or $1,999 for one line, once, including GST. Call charges are extra.

## You can’t stop halfway through a colour

Salon work happens in blocks. A colour takes an hour or more, and stopping to answer the phone isn’t fair on the client in the chair. Many salons let calls go to voicemail during appointments and ring back later.

Some callers book online instead. Others don’t leave a message. An [AI voice receptionist](/services/ai-voice-receptionist) can answer while you work, offer free times and book the appointment.

We couldn’t find an independent Australian figure for missed salon calls. Most numbers online come from booking apps and phone companies. We sell AI receptionists, so check your own call log.

## Count your own calls for two weeks

Each Saturday, look at your missed calls for the week. Ring back unknown numbers and note which wanted to book, which wanted to change a booking, and which were sales calls.

Then do the sum. Say you miss 14 calls a week, eight wanted to book, and three of those eight would have booked if someone answered. If an appointment leaves $45 in profit, that’s $135 a week, and a $1,999 set-up takes about 15 weeks to pay for itself, before call charges. Those figures are made up. If most of your clients already book online, the number may be much smaller.

## Services take different amounts of time

A fringe trim and a full head of foils don’t need the same gap. The AI needs your service list, how long each takes, and which staff member does what.

| The call | What the AI does | What you get |
|---|---|---|
| Book a cut and colour | Checks the time needed and offers free slots | A booking |
| Move an appointment | Finds the booking and offers new times | The changed booking |
| Cancel on the day | Cancels and notes your cancellation policy | A gap you can fill |
| “How much is balayage?” | Gives your approved price or price range | Nothing, unless they book |
| Bridal or group booking | Takes details and says you’ll confirm | A message for you |
| Reaction or complaint after a service | Takes a message and marks it for you | A message straight away |

## Cancellations and deposits

Late cancellations cost salons money. The AI can read out your cancellation policy when someone books or cancels, as long as the policy is written down clearly.

If you take deposits, the [ACCC](https://www.accc.gov.au/business/pricing/price-displays) says businesses must communicate clear and accurate prices before a customer books, including unavoidable fees. Whatever the AI says about deposits or cancellation fees has to match your policy. The ACCC also says businesses’ [consumer law obligations continue when they use AI](https://www.accc.gov.au/business/artificial-intelligence-ai-and-consumer-law). This is general information, not legal advice.

## Patch tests and skin reactions

Some colour and beauty services need a patch test first. The AI can remind callers of your rule if you’ve given it one, and book the test. Questions about a reaction after a service should go to you straight away.

Client notes can include health details, such as allergies. The [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business) explains which small businesses the Privacy Act covers. Its [guidance on commercially available AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) says privacy obligations cover personal information put into an AI system and what comes out of it. Even if the Act doesn’t cover your salon, collect only what you need to make the booking. This is general information, not legal advice.

## What it costs

- **$249** gets you a demo that answers as your salon.
- **$1,999** answers your phone when you’re busy or closed, books into one calendar and takes messages.
- **$10,000** covers several lines or salons and connects your booking system.

All prices are one-off and include GST. See [all prices](/pricing).

## Regular clients and new clients

Regular clients often want the same stylist and the same service. The AI can ask whether they’d like their usual stylist, if you give it that option. New clients may ask about consultations, parking or whether you do a particular service, so give it clear answers for those questions.

Salons also get calls from people running late. The AI can take the message and mark it for you, so you can decide whether to shorten the service or move the booking. It shouldn’t promise that a late client will still be seen.

If you sell products in the salon, callers may ask whether something is in stock. Unless the AI can see your stock, it should take a message rather than guess.

## Who it suits

It suits a salon with a few chairs and one phone line, where clients still ring to book and calls are missed during appointments. That’s the $1,999 set-up. A salon group, or one that wants its booking software connected, would need the $10,000 build.

## When to skip it

- **Nearly all your clients book online.** Check how many calls you actually miss first.
- **You work alone and get a few calls a day.** A booking link in your voicemail and Instagram bio may be enough.
- **Your prices depend on a consultation.** Let the AI book the consultation rather than quote.

## Before you switch it on

- List every service, how long it takes and who does it
- Write down prices or price ranges it may quote
- Add your cancellation, deposit and patch test rules
- Decide which calls come to you, such as complaints and reactions
- Ring it while music is playing and ask for a service you don’t offer

## Frequently asked questions

### Can it book with a particular stylist?
Yes, if you give it each stylist’s services and hours.

### Can it fill last-minute gaps?
It can offer cancelled slots to callers. Ringing past clients to offer a gap is a different job, and rules on marketing messages apply.

### Does it work with salon booking apps?
Sometimes. Tell us which one you use and we’ll check before you pay for anything.

### Will clients mind talking to an AI?
Some will. It says it’s an AI at the start, and “Can I speak to a person?” works every time.
`),
};
