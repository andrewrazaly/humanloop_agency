import { article } from "../markdown";
import type { Post } from "../posts";

export const escalation: Post = {
  slug: "ai-emergency-call-escalation-rules",
  title: "Emergency call escalation with an AI phone system: rules to write before launch",
  summary: "An AI can answer at 2am, but it shouldn’t decide what counts as an emergency alone. Here’s how to write escalation rules, and test them.",
  published: "2027-04-06",
  updated: "2026-12-26",
  service: { label: "Our AI voice receptionist", href: "/services/ai-voice-receptionist" },
  ...article(`
Emergency call escalation with an AI phone system means writing rules for which calls are urgent, who gets contacted, how quickly, and what the caller is told while they wait. The AI follows those rules and passes urgent calls to a person. It doesn’t decide on its own what counts as an emergency. With us, a single-line AI receptionist costs $1,999, once, including GST, and urgent calls are passed to a person.

## The AI should follow your rules

Every business has its own idea of urgent. For a plumber, it’s a burst pipe. For a vet, it’s a pet that ate rat bait. For an IT company, it’s a server that’s down.

An [AI voice receptionist](/services/ai-voice-receptionist) can put urgent callers through to whoever is on call. But it needs your list of urgent signs, and your on-call roster, before it can do that safely.

We haven’t found an independent Australian figure for how often AI phone systems mishandle urgent calls. Test your own set-up instead of relying on vendor claims.

## Write the escalation list

Sit down with the people who handle urgent calls and list the situations that can’t wait until morning. For each one, write what the caller should be told and who should be contacted.

| Situation | What the caller is told | Who is contacted |
|---|---|---|
| Danger to life, gas smell or fire | Get clear and ring 000 first | On-call person, straight away |
| Burst pipe or flooding | Where to turn off the water, if safe | On-call plumber |
| No power or sparking | Stay away from the fault and contact the distributor’s emergency line | On-call electrician |
| Sick or injured animal | Your clinic’s emergency steps | On-call vet or nurse |
| Upset customer, not urgent | Someone will call back | Message marked for the morning |
| Everything else | Details taken for a call back | Summary in the morning |

The first row matters most. If someone is in danger, the AI should tell them to ring 000 before anything else.

## Decide who gets called, and what happens if they don’t answer

Write down whose phone rings, and who is next if they don’t answer. If nobody answers, decide what the caller is told and how the message is sent, such as a text and an email.

Rosters change. If a different person is on call each week, make sure the roster is easy to update, and check it each time it changes.

## Tell callers what’s happening

Callers in a hurry want to know someone is dealing with it. The AI should say what it’s doing, such as “I’m contacting the on-call plumber now”, and what the caller should do while they wait.

It should also say it’s an AI assistant. The [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) says public-facing AI tools should be clearly identified as AI, where privacy obligations apply.

## Health and safety calls

Some urgent calls involve health information. [Ahpra](https://www.ahpra.gov.au/Resources/Artificial-intelligence-in-healthcare.aspx) says health practitioners remain responsible for safe care when using AI and should apply human judgement to its output. For clinics, urgent health calls should reach a clinician quickly, and the AI shouldn’t give clinical advice.

Recording rules differ between states. [Sprintlaw](https://sprintlaw.com.au/articles/business-call-recording-laws/), an Australian law firm, recommends telling callers before recording starts. This is general information, not legal advice.

## Do the sum before you buy

Count the urgent calls you received after hours last month, and how many you missed. Say you had six urgent calls, missed two, and one of those two went to a competitor. If that job was worth $400 in profit, that’s $400 a month. Those figures are made up. The bigger point is safety and trust: a missed urgent call can cost a customer for good.

## What it costs

- **$249** gets you a demo that answers as your business.
- **$1,999** answers one line after hours or when you’re busy, and passes urgent calls to a person.
- **$10,000** covers several lines, locations or teams, with up to 40 types of call.

All prices are one-off and include GST. See [all prices](/pricing).

## Review the rules after real calls

The first few urgent calls will show gaps in the list. A caller might describe a problem in words you didn’t expect, or an urgent call might be treated as routine. Read the logs after each urgent call and update the list.

Keep a short record of each escalation: when the call came in, who was contacted, whether they answered, and what the caller was told. If something goes wrong, that record shows where.

## Who it suits

It suits a business that gets occasional urgent calls after hours and has someone who can be on call. That’s the $1,999 set-up. A business with several teams or locations on different rosters would need the $10,000 build.

## When to skip it

- **Almost every call is an emergency.** A trained person should answer.
- **Nobody can be on call.** If urgent calls can’t reach anyone, the AI can only take a message.
- **You can’t write clear urgent rules.** Without them, the AI can’t tell urgent from routine.

## Test it before anyone else does

- Call with each urgent situation on your list
- Call with something that sounds urgent but isn’t
- Test when the on-call person doesn’t answer
- Test a caller who is panicking or shouting
- Check the messages and logs after each test

## Frequently asked questions

### Can the AI ring 000 for the caller?
No. It should tell the caller to ring 000 themselves if there’s danger.

### What if the on-call person is asleep?
Set a backup contact, and decide what the caller is told if nobody answers.

### Can it tell urgent from routine?
It can match what callers say against your urgent list. When unsure, it should treat the call as urgent.

### Can we change the rules later?
Yes. Review them after the first few urgent calls and update the list.
`),
};
