import { article } from "../markdown";
import type { Post } from "../posts";

export const medicalPractices: Post = {
  slug: "ai-for-medical-practices-australia",
  title: "AI for medical practices in Australia: phones, recalls and the clinical line",
  summary: "A GP practice phone rings while reception is checking patients in. Here’s what AI can safely take on, what must stay with a clinician, and how to test it.",
  published: "2027-04-27",
  updated: "2026-12-26",
  service: { label: "Our AI voice receptionist", href: "/services/ai-voice-receptionist" },
  ...article(`
AI for medical practices in Australia mostly means help with the admin around care: answering the phone, booking and moving appointments, sending recall reminders and sorting routine requests. Clinical questions, results and anything urgent stay with a GP, nurse or trained receptionist. With us, a phone set-up costs $249 for a demo or $1,999 for one line, once, including GST. Call charges are extra.

## Where the admin piles up in a GP practice

Reception in a general practice answers the phone, checks patients in, takes payments and handles requests for scripts, referrals and results. At 8:30am, when the phones open and the waiting room fills, something waits.

We couldn’t find a reliable, independent Australian figure for how many calls a GP practice misses. Most numbers online come from companies selling phone or booking systems, and few explain how they counted. We sell AI phone answering, so weigh our view the same way.

Your own records are better. Most practice phone systems log missed and abandoned calls, and your booking software shows how many appointments were moved or cancelled online versus by phone.

## Count your own calls and requests for two weeks

Each Friday, pull the call log and count missed calls during opening hours and after close. Ring back the numbers you don’t recognise and note what each caller wanted: a booking, a script request, a results question, or something else.

Then do the sum. Say reception misses 25 calls a week, 10 of those callers wanted a standard appointment, and 6 of them booked elsewhere or gave up. If each standard consult is worth $40 in profit to the practice, that’s $240 a week, and a $1,999 set-up pays for itself in about nine weeks, before call charges. Those figures are made up. If most missed calls turn out to be results questions that need a nurse anyway, the saving is smaller than it looks.

## What AI can take on, and what it must not

The line is between admin and clinical judgement. Booking a standard appointment is admin. Deciding whether chest pain can wait until tomorrow is clinical.

| Request | What AI can do | Who decides |
|---|---|---|
| Book, move or cancel a standard appointment | Offer free times and confirm the booking | The patient |
| Opening hours, fees, billing and parking | Answer from approved information | Nobody, if the answer is approved |
| Script or referral request | Take the details and pass them on | A GP approves the request |
| “Are my results back?” | Take a message without confirming anything | A clinician contacts the patient |
| Chest pain, breathing trouble or a child who is very unwell | Tell the caller to ring 000 if it’s an emergency, and put the call through | A clinician or 000 |
| Someone asking about another person’s care | Take a message without confirming the person is a patient | Reception |

Recall reminders sit in the admin column too. An AI can call or message patients who are due for a check, as long as the practice has permission to contact them that way and the message doesn’t reveal health details to anyone else.

## Health information changes the privacy rules

The [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business), Australia’s privacy regulator, says health service providers are covered by the Privacy Act whatever their turnover. A GP practice is a health service provider, so the Act applies to call recordings, transcripts and messages the AI creates.

The OAIC’s [health service providers](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/health-service-providers) page is the starting point for practices handling sensitive health information. In practice, ask any vendor where recordings and transcripts are stored, who can see them, whether they’re used to train models, and how long they’re kept. The OAIC’s [guidance on commercially available AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) covers putting personal information into AI tools.

[Ahpra](https://www.ahpra.gov.au/Resources/Artificial-intelligence-in-healthcare.aspx) says practitioners remain responsible for safe care when they use AI, and should tell patients when AI is involved. So the greeting should say it’s an AI assistant, and say if the call is recorded. This is general information, not legal advice.

## Phones, recalls and requests are different jobs

A phone line that books appointments is one job. Recall reminders are a second job, and sorting script and referral requests from email or web forms is a third. Start with the one that causes the most missed work, usually the phone.

Our [AI voice receptionist](/services/ai-voice-receptionist) answers calls, books into a calendar and passes urgent calls to a person. Requests that arrive by email or form can be sorted and drafted with [workflow automation](/services/workflow-automation), with a staff member approving anything that goes back to a patient.

## What it costs

The $249 demo answers as your practice, using your hours, fees and common questions. The $1,999 set-up answers one line, books into one calendar and passes urgent calls to a person. The $10,000 build covers several lines or sites, connects your booking software and handles up to 40 types of call. All prices are one-off and include GST. See [all prices](/pricing).

Connecting directly to practice software depends on the software and the access it allows. Tell us what you use and we’ll check before you pay for anything.

## Script requests and results need their own rules

Requests for repeat scripts and referrals are common in general practice, and they look simple. They aren’t always. A script request may need a GP to check when the patient was last seen, and a referral may depend on a recent consultation. The AI can collect the patient’s name, date of birth, the medication or referral requested, and the pharmacy or specialist involved, then pass the request to the practice team. It shouldn’t promise that a script will be ready by a certain time.

Results are more sensitive again. Some practices release results only after a GP has reviewed them, and some results need a conversation. The safest rule is that the AI never says whether results are in, normal or abnormal. It takes a message, marks it for the practice, and tells the caller someone will be in touch.

## Who it suits

It suits a practice with several GPs, a busy reception and one main phone line, where missed calls are mostly bookings and routine questions. That’s the $1,999 set-up. A practice group with several sites, or one that wants requests sorted across phone, email and forms, would need the $10,000 build.

## When to skip it

Skip it if your books are full for weeks and extra bookings can’t be seen. Skip it too if most calls are clinical, or if nobody on staff can read the call summaries each day and correct wrong answers.

## Before you switch it on

- Write down what it may say about fees, billing and results, and what it must never say
- List the symptoms that mean “put this call through now” or “ring 000”
- Agree the greeting, including that it’s an AI and whether calls are recorded
- Check where recordings and transcripts are stored, and for how long
- Ring it as a worried parent, an older patient with a hearing difficulty, and someone asking about a relative

## Frequently asked questions

### Can AI triage patients by how urgent they are?
It can follow rules you set, such as passing on calls that mention chest pain or breathing trouble. It shouldn’t decide how urgent a symptom is. That stays with a clinician.

### Can it tell patients their results?
No. It can take a message and say a clinician will be in touch, without confirming whether results are back.

### Does it work with our practice software?
Sometimes. It depends on the software and what access it allows. We check before you pay, and if a direct connection isn’t possible it can book into a calendar reception checks.

### Do we need to tell patients it’s an AI?
We’d always say so at the start of the call. Ahpra’s guidance says practitioners should tell patients when AI is being used.
`),
};
