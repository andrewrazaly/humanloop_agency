import { article } from "../markdown";
import type { Post } from "../posts";

export const dental: Post = {
  slug: "ai-receptionist-for-dental-clinics",
  title: "AI receptionist for dental clinics: bookings, privacy and when to skip it",
  summary: "The phone rings while your hands are in someone’s mouth. Here’s what an AI can book, what it should never say, and how to test it before patients hear it.",
  published: "2027-02-16",
  updated: "2026-12-26",
  service: { label: "Our AI voice receptionist", href: "/services/ai-voice-receptionist" },
  ...article(`
An AI receptionist for a dental clinic answers the phone while your team is chairside. It books, moves and cancels appointments, answers questions about hours, fees and health funds from information you’ve approved, and passes anything urgent or clinical to a person. With us it costs $249 for a demo or $1,999 for one line, once, including GST. Call charges are extra.

## Why the front desk misses calls

A dental front desk does three jobs at once. It greets the patient in front of it, takes payment, and answers the phone. When a family of four arrives at 3:30pm, the phone loses.

We couldn’t find a reliable Australian figure for how many dental calls go unanswered. The numbers that come up in searches are mostly from companies selling phone systems or answering services, and few show how they counted. We sell AI receptionists, so treat our view with the same caution.

Your own phone records are better evidence. Most practice phone systems and VoIP providers keep a call log that shows missed and abandoned calls. If yours doesn’t, ask the provider.

## Count your own calls for two weeks

Pull the call log each Friday. Count the missed calls during opening hours and after close, then ring back the numbers you don’t know and note which were new patients, which were existing patients moving a booking, and which were suppliers or sales calls.

Then do the sum. Say you miss 12 calls a week, three of them are new patients, and one of those three would have booked. If a new patient is worth $180 in profit on the first visit, that’s $180 a week, and a $1,999 set-up takes about 11 weeks to pay for itself, before call charges. Those figures are made up. If your numbers come out at $30 a week, a better voicemail greeting may be enough.

## What it should handle, and what it shouldn’t

The safe split is simple. Bookings and practice information can go to the AI. Anything about symptoms, pain or treatment goes to a person.

| The call | What the AI does | What your team gets |
|---|---|---|
| New patient wants a check-up | Offers free times, takes name, number and health fund | A booking in the calendar and a summary |
| Existing patient moving an appointment | Finds the booking and offers new times | The changed booking |
| “How much is a crown?” | Gives the fee range you’ve approved, or says it depends on the exam | Nothing, unless they book |
| Severe pain, swelling or a knocked-out tooth | Marks it urgent and puts the call through | A live call, with notes |
| A question about treatment or medication | Says a clinician will call back | A message marked for a clinician |
| Someone asking for results or records | Takes a message without confirming details | A message for the front desk |

That last row matters. A caller can say they’re a patient’s partner, parent or insurer. The AI shouldn’t confirm that someone is a patient, let alone discuss their care.

## Health information changes the privacy rules

The [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business), Australia’s privacy regulator, says most small businesses aren’t covered by the Privacy Act, but health service providers are covered whatever their turnover. A dental clinic is a health service provider, so the Act applies to what your phone system records and stores.

The OAIC’s [guide to health privacy](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/health-service-providers/guide-to-health-privacy) is written for health service providers that handle sensitive health information. In practice, that means knowing where call recordings and transcripts are stored, who can see them, and how long they’re kept.

[Ahpra](https://www.ahpra.gov.au/Resources/Artificial-intelligence-in-healthcare.aspx) says practitioners stay responsible for safe care when they use AI, and should tell patients when AI is being used. It also says recording tools can raise consent issues. So the greeting should say it’s an AI assistant, and that the call is recorded if it is. Recording rules differ between states, and [Sprintlaw](https://sprintlaw.com.au/articles/business-call-recording-laws/), an Australian law firm, recommends telling callers before recording starts. This is general information, not legal advice.

## Connecting it to your booking system

Our [AI voice receptionist](/services/ai-voice-receptionist) works with Google and Microsoft calendars, and the service page lists Cliniko among the booking systems it can work with. Dental software varies, so tell us what you use and we’ll check how it connects before you pay for anything.

The $1,999 set-up books into one calendar. If you have several chairs’ worth of diaries, more than one location, or want bookings written straight into your practice software, that’s the $10,000 build.

## What it costs

- **$249** gets you a demo that answers as your clinic, with your hours, fees and ten common questions.
- **$1,999** answers your phone after hours or when the desk is busy, books into one calendar and passes urgent calls to a person.
- **$10,000** covers several lines or locations, connects your booking system and handles up to 40 types of call.

All prices are one-off and include GST. See [all prices](/pricing).

## New patients and existing patients sound different

A new patient often asks about fees, health funds, parking and whether you’re taking new patients. An existing patient usually wants to move a booking or ask about a visit they’ve already had. The AI can handle both kinds of booking, but it should treat questions about past visits as messages for the front desk.

If your clinic has a new patient form, the AI can tell callers it will be sent after booking, rather than asking lots of questions on the phone. Shorter calls are easier for patients, and they leave less personal information in the call record.

## Who it suits

It suits a clinic with one or two dentists, a busy front desk and one main phone line, where missed calls are mostly bookings and fee questions. That’s what the $1,999 set-up covers. A group practice with several locations would need the $10,000 build.

## When to skip it

- **Your diary is already full for weeks ahead.** Answering more calls won’t add patients if you can’t see them.
- **Most calls are clinical.** If callers mainly ring about pain, treatment plans or results, a trained person should answer.
- **Nobody can review the calls.** Someone needs to read the summaries each day and fix wrong answers.

## Before you switch it on

- Write down the fee ranges it may quote, and the questions it must never answer
- List what counts as urgent, and whose phone rings
- Decide the greeting, including that it’s an AI and whether calls are recorded
- Check where recordings and transcripts are stored, and for how long
- Ring it as a nervous patient, a parent of a child, and someone asking about another person’s appointment

## Frequently asked questions

### Can it book into our dental software?
Sometimes. It depends on the software and what access it allows. We check before you pay for anything, and if a direct connection isn’t possible it can book into a calendar your team checks.

### Will it give dental advice?
No. It can share approved information such as opening hours and fees. Questions about pain, treatment or medication go to your team.

### Can patients still reach a person?
Yes. “Can I speak to a person?” works every time. It transfers the call or takes a message.

### Do we have to tell patients it’s an AI?
We’d always say so at the start. Ahpra’s guidance says practitioners should inform patients about their use of AI, and being upfront avoids complaints later.
`),
};
