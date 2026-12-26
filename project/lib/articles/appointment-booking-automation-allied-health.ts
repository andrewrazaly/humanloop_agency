import { article } from "../markdown";
import type { Post } from "../posts";

export const alliedHealth: Post = {
  slug: "appointment-booking-automation-allied-health",
  title: "Appointment booking automation for physios and allied health: what to automate",
  summary: "Bookings, reminders, cancellations and recalls take up a lot of admin time. Here’s which parts can run on their own, and which need a person.",
  published: "2027-03-04",
  updated: "2026-12-26",
  service: { label: "Our workflow automation", href: "/services/workflow-automation" },
  ...article(`
Appointment booking automation for physios and allied health clinics connects your booking system, calendar, reminders and inbox so routine admin happens without retyping. It can confirm bookings, send reminders, offer cancelled slots to a waitlist and flag recalls for a person to approve. With us it costs $249 for one small automation or $1,999 for one whole process, once, including GST. Software and message costs are extra.

## Where the admin time goes

Most allied health clinics already take online bookings. The time goes on everything around them. Someone confirms new patients, chases forms, moves appointments, fills gaps from cancellations and remembers who is due back.

[Workflow automation](/services/workflow-automation) joins the tools you already use so those steps happen in order. A person is asked only when something needs judgement.

We haven’t found an independent Australian figure for how much admin time allied health clinics spend on bookings. Software companies publish time-saving claims, but they sell the software. Time your own week instead.

## Count your own hours for two weeks

Ask whoever handles bookings to note the time spent each day on confirmations, reminders, rescheduling, waitlists and recalls. Keep it rough. Ten-minute blocks are fine.

Then do the sum. Say the clinic spends four hours a week on these tasks, and automation halves that. At $40 an hour, that’s $80 a week, so a $1,999 set-up takes about 25 weeks to pay for itself, before software costs. Those figures are made up. If you spend one hour a week, leave it alone.

## What can run on its own, and what shouldn’t

The safest automations move information and send routine messages. Anything clinical stays with a practitioner.

| Task | Can it be automated? | Where a person stays |
|---|---|---|
| Booking confirmation | Yes | Only if details look wrong |
| Appointment reminder | Yes | No, unless the patient replies with a question |
| Rescheduling request | Often | If the new time needs a specific practitioner |
| Filling a cancelled slot | Yes, by offering it to a waitlist | If the patient needs a particular type of appointment |
| Recall for a review | Drafted automatically | A practitioner approves who is recalled |
| Question about symptoms or treatment | No | Always a practitioner |

## Reminders are not marketing

A reminder about an appointment someone booked is different from a message offering a discount or promoting a new service. The [ACMA](https://www.acma.gov.au/avoid-sending-spam) says businesses that send marketing emails or messages must first have consent, identify themselves and make it easy to unsubscribe.

Keep recall and reminder messages about the patient’s care, and keep promotions separate. If you send branded text messages, the ACMA’s [SMS Sender ID Register](https://www.acma.gov.au/sms-sender-id-register) now requires sender names to be registered. This is general information, not legal advice.

## Health information needs care

The [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business) says health service providers are covered by the Privacy Act whatever their turnover. Allied health clinics handle health information, so check where booking data, messages and notes are stored.

The OAIC’s [guide to health privacy](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/health-service-providers/guide-to-health-privacy) covers health service providers, including allied health professionals. Keep clinical notes out of reminder messages. A reminder needs a time, a place and a name, not a diagnosis.

[Ahpra](https://www.ahpra.gov.au/Resources/Artificial-intelligence-in-healthcare.aspx) says practitioners remain accountable when they use AI and should apply human judgement to its output. That’s one reason recalls and anything clinical should wait for a practitioner’s approval.

## What it costs

- **$249** gets you one small automation, such as a booking confirmation and reminder.
- **$1,999** covers one whole process, such as booking to reminder to waitlist, with up to five tools connected.
- **$10,000** joins up the main admin of the clinic, with up to six connected processes.

All prices are one-off and include GST. See [all prices](/pricing).

## Cancellations and the waitlist

A cancelled appointment is only a lost gap if nobody knows about it. Automation can offer the freed time to people on a waitlist, in the order you choose, and stop once someone accepts. Your rules decide who is offered the slot first, such as patients waiting for that practitioner.

Late cancellations are a judgement call. The automation can note them and apply your policy wording, but decisions about fees should stay with your team.

## Who it suits

It suits a clinic with online booking already in place, a steady flow of appointments and admin staff spending hours each week on reminders and changes. That’s the $1,999 set-up. A clinic with several sites or many connected processes would need the $10,000 build.

## When to skip it

- **Your booking software already sends reminders and runs a waitlist.** Turn those features on first.
- **You see a handful of patients a week.** Manual booking is fine at that size.
- **Your appointment types aren’t written down.** Automation needs clear rules for length, practitioner and price.

## Before you switch it on

- List appointment types, lengths and which practitioner does each
- Write your cancellation and waitlist rules
- Separate care messages from marketing messages
- Check where patient data is stored by each tool
- Test with a new patient, a late cancellation and a patient who replies to a reminder with a question

## Frequently asked questions

### Does it work with Cliniko?
Our voice receptionist page lists Cliniko among the booking systems it works with. For automation, we check your system’s connections before you pay for anything.

### Can it send reminders by SMS?
Yes, through an SMS provider. Message costs are paid to that provider.

### Will patients get messages without us seeing them?
Not unless you choose that. New workflows start with a person approving messages, and you can loosen that later.

### Can it handle NDIS or WorkCover bookings?
It can collect the details and flag them. Claims and approvals stay with your team.
`),
};
