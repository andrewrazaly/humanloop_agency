import { article } from "../markdown";
import type { Post } from "../posts";

export const gyms: Post = {
  slug: "ai-receptionist-for-gyms-and-fitness-studios",
  title: "AI receptionist for gyms and fitness studios: trials, class bookings and cancellations",
  summary: "Front desk staff are signing people in while the phone rings. Here’s what an AI can handle for a gym, and the membership questions it should pass on.",
  published: "2027-04-15",
  updated: "2026-12-26",
  service: { label: "Our AI voice receptionist", href: "/services/ai-voice-receptionist" },
  ...article(`
An AI receptionist for a gym or fitness studio answers calls when the front desk is busy or closed. It books trial sessions and classes, answers questions about hours, prices and timetables you’ve approved, and passes membership cancellations, complaints and health questions to staff. With us it costs $249 for a demo or $1,999 for one line, once, including GST. Call charges are extra.

## The desk is busy when people call

At peak times, front desk staff are signing members in, helping new people and answering questions face to face. The phone rings, and nobody gets to it. Early mornings and evenings are busy for calls too, when people plan their week.

An [AI voice receptionist](/services/ai-voice-receptionist) can answer those calls, book a trial or class, and send a summary to staff.

We haven’t found an independent Australian figure for missed calls at gyms. Gym software companies publish figures, but they sell booking and retention tools. Check your own call log.

## Count your own calls for two weeks

Each week, count missed calls during peak times and outside staffed hours. Ring back unknown numbers and note which asked about trials, classes, memberships or cancellations.

Then do the sum. Say you miss 15 calls a week, five ask about a trial, and one of those five would have joined. If a new member is worth $300 in profit over their first months, that’s $300 a week. Those figures are made up. If most missed calls are members asking about class times, a clear timetable online may help more.

## What it can handle

| The call | What the AI does | What staff get |
|---|---|---|
| Book a trial | Offers times and takes contact details | A booking |
| Book or cancel a class | Checks availability if connected | The updated booking |
| “What are your hours?” | Answers from approved information | Nothing |
| Membership price | Gives approved prices and inclusions | Nothing, unless they book |
| Cancel a membership | Takes the request and explains the process | A message for staff |
| Injury or health question | Says a staff member will call | A message for staff |

## Membership cancellations need a person

Cancellations can involve contract terms, notice periods and fees. The AI should take the request and pass it on, not argue or refuse.

The [ACCC](https://www.accc.gov.au/business/artificial-intelligence-ai-and-consumer-law) says businesses’ consumer law obligations continue when they use AI. If the AI tells a member something wrong about cancelling, that’s your business speaking. [Business Queensland](https://www.business.qld.gov.au/running-business/consumer-laws) has an overview of consumer law obligations for businesses. This is general information, not legal advice.

## Health information and privacy

Gyms sometimes collect health details, such as injuries or medical conditions on a sign-up form. The OAIC’s [guide to health privacy](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/health-service-providers/guide-to-health-privacy) lists gyms among the organisations that may handle health information.

The [OAIC’s small business page](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business) explains which small businesses the Privacy Act covers. Keep health questions out of the AI’s script, and collect only what you need to book a trial. This is general information, not legal advice.

## What it costs

- **$249** gets you a demo that answers as your gym or studio.
- **$1,999** answers one line when the desk is busy or closed, books into one calendar and takes messages.
- **$10,000** covers several lines or locations and connects your booking system.

All prices are one-off and include GST. See [all prices](/pricing).

## Trials and new members

Trial bookings are often the most valuable calls. The AI should make them easy: offer times, take a name and number, and tell the caller what to bring if you’ve given it that information.

Class bookings can be trickier if classes fill up. If the AI can’t see live availability, it should take a request and let staff confirm.

Members also ring to freeze a membership or ask about fees. These calls can involve contract terms, so the AI should take the details and pass them to staff.

Gyms also get calls about personal training sessions. The AI can take the request and pass it to the trainer, rather than promising a time the trainer hasn’t confirmed.

If you run challenges or short programs, callers may ask about start dates. Give the AI the current dates, and update them when a new program starts.

## Who it suits

It suits a gym or studio with one location, where calls about trials and classes are missed at peak times or outside staffed hours. That’s the $1,999 set-up. A gym with several locations or a connected booking system would need the $10,000 build.

## When to skip it

- **Most members book through your app.** Check how many calls you actually miss.
- **The desk is staffed all opening hours and calls are answered.** You may only need after-hours cover.
- **Your prices and class rules change often.** Keep the AI’s information up to date, or don’t use it for prices.

## Before you switch it on

- Write down trial, class and membership prices it may quote
- Set your cancellation process and what the AI should say
- Decide which calls go to staff, including health questions and complaints
- Add your class timetable and holiday hours
- Ring it during a busy class with music playing

## Frequently asked questions

### Can it book classes?
Yes, if it can see your class availability. Otherwise it takes a request for staff.

### Can it cancel memberships?
It can take the request and explain your process. Staff handle the cancellation.

### Can it sell memberships?
It can answer price questions and book a trial. We’d leave sign-ups and payments to your team or your app.

### Can it keep our number?
Yes. Calls forward from your existing number when you choose.
`),
};
