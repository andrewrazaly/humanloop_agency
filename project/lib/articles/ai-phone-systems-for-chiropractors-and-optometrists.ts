import { article } from "../markdown";
import type { Post } from "../posts";

export const chiroOptometry: Post = {
  slug: "ai-phone-systems-for-chiropractors-and-optometrists",
  title: "AI phone systems for chiropractors and optometrists: call triage and patient recalls",
  summary: "Chiropractic and optometry practices lose calls while staff are with patients. Here’s how an AI phone system can triage calls, book visits and run recalls safely.",
  published: "2026-12-28",
  updated: "2026-12-28",
  service: { label: "Our AI voice receptionist", href: "/services/ai-voice-receptionist" },
  ...article(`
An AI phone system for chiropractors and optometrists answers calls while staff are with patients, books and moves appointments, sorts urgent calls from routine ones, and helps run recall reminders for check-ups and eye tests. Clinical questions stay with the practitioner. With us, it costs $249 for a demo or $1,999 for one line, once, including GST. Call charges are extra.

## The phone rings during appointments

In a chiropractic or optometry practice, the person who answers the phone is often also checking patients in, handling payments or assisting the practitioner. When two patients arrive and the phone rings, the call waits.

Calls also come in before opening and after close, when people book around work. A caller who reaches voicemail may book elsewhere.

## Triage means sorting, not diagnosing

Phone triage here means working out what kind of call it is and where it should go. It doesn’t mean assessing symptoms.

| Call | What the AI does | Who decides |
|---|---|---|
| Book a check-up, adjustment or eye test | Offers free times and confirms | The patient |
| Move or cancel an appointment | Finds the booking and offers new times | The patient |
| Fees, health funds and opening hours | Answers from approved information | Nobody, if approved |
| Sudden vision loss, flashes, eye injury or severe pain | Marks it urgent and puts the call through, or advises 000 if it’s an emergency | Practitioner or 000 |
| Numbness, weakness or severe back pain after an injury | Marks it urgent and puts the call through | Practitioner or 000 |
| Question about glasses, lenses or treatment | Takes a message for staff | Practice staff |

Write the urgent list with your practitioners. They know which symptoms need same-day attention.

## Recalls bring patients back

Both kinds of practice rely on recalls: regular chiropractic reviews, and eye tests due every year or two. An AI can call or message patients who are due, offer booking times and record the response.

Check that patients have agreed to be contacted that way, and keep recall messages free of health details that someone else might see or hear. Reminders about appointments are different from marketing, so keep them separate from promotions.

## Health information and privacy

The [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business) says health service providers are covered by the Privacy Act whatever their turnover. Chiropractic and optometry practices handle health information, so the Act applies to call recordings, transcripts and messages.

The OAIC’s [health service providers](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/health-service-providers) page is a useful starting point. [Ahpra](https://www.ahpra.gov.au/Resources/Artificial-intelligence-in-healthcare.aspx) says practitioners remain responsible for safe care when using AI and should tell patients when AI is used. Chiropractors and optometrists are registered with Ahpra, so the greeting should say it’s an AI assistant. This is general information, not legal advice.

## Do the sum before you buy

Count missed calls for two weeks. Say you miss 15 calls a week, eight were bookings, and three of those callers booked elsewhere. If a visit is worth $50 in profit, that’s $150 a week, and a $1,999 set-up pays for itself in about 13 weeks, before call charges. Those figures are made up. Add recall bookings if you run recalls by phone.

## Connecting to your booking system

Our [AI voice receptionist](/services/ai-voice-receptionist) books into Google and Microsoft calendars, and can pass urgent calls to a person. Practice software varies, so tell us what you use and we’ll check how it connects before you pay for anything. Recall calls can be set up through [AI outbound calls](/services/ai-outbound-calls).

## What it costs

The $249 demo answers as your practice, using your hours, fees and common questions. The $1,999 set-up answers one line, books into one calendar and passes urgent calls to a person. The $10,000 build covers several lines or sites and connects your booking software. Recall calls are a separate set-up, at $1,999 for one type of call. All prices are one-off and include GST. See [all prices](/pricing).

## New patients and regular patients

New patients often ask about fees, health fund rebates, parking and what happens at a first visit. Regular patients usually want to move a booking or ask about an appointment they’ve already had. The AI can handle bookings for both, using approved information.

Questions about rebates should be answered carefully. Rebates depend on the patient’s fund and cover, so the AI can explain that patients should check with their health fund, rather than quoting an amount. Questions about treatment or symptoms go to the practice team.

## Who it suits

It suits a chiropractic or optometry practice with busy appointment times, one main phone line and patients due for recalls. That’s the $1,999 set-up. A practice with several sites, or one that wants its booking software connected, would need the $10,000 build.

## When to skip it

Skip it if your appointment book is full for weeks and extra bookings can’t be seen. Skip it too if most calls are clinical questions, or if nobody can review call summaries each day.

## Before you switch it on

- Write the urgent symptom list with your practitioners
- List what it may say about fees and health funds
- Check patient consent for recall calls and messages
- Agree the greeting, including that it’s an AI and whether calls are recorded
- Test with a booking, a recall response, and a caller reporting sudden vision loss

## Frequently asked questions

### Can it tell if an eye problem is urgent?
It can follow rules you set, such as passing on calls about sudden vision loss or eye injury. It shouldn’t assess symptoms.

### Can it run recall reminders?
Yes, by call or message, if patients have agreed to be contacted that way.

### Does it work with our practice software?
Sometimes. It depends on the software and what access it allows. We check before you pay.

### Do we need to tell patients it’s an AI?
We’d always say so at the start. Ahpra’s guidance says practitioners should tell patients when AI is used.
`),
};
