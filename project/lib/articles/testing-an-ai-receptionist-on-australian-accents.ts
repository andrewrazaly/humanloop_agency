import { article } from "../markdown";
import type { Post } from "../posts";

export const accentTesting: Post = {
  slug: "testing-an-ai-receptionist-on-australian-accents",
  title: "Testing an AI receptionist on Australian accents, noise and interruptions",
  summary: "A demo call in a quiet office tells you very little. Here’s how to test an AI phone receptionist with real accents, bad lines and callers who interrupt.",
  published: "2027-04-01",
  updated: "2026-12-26",
  service: { label: "Our AI voice receptionist", href: "/services/ai-voice-receptionist" },
  ...article(`
Testing an AI receptionist means ringing it the way your customers will: with different Australian accents, background noise, interruptions and unusual requests. You check whether it understands names, suburbs and numbers, how long it takes to reply, and whether it hands over when it should. With us, a demo you can ring costs $249, and the $1,999 single-line set-up includes fifty test calls before it goes live.

## Demos are made to sound good

A sales demo usually uses a clear voice, a quiet room and a simple question. Your callers won’t be like that. They’ll ring from cars, shops and worksites, speak quickly, change their minds and talk over the greeting.

So test it yourself before customers do. Our [AI voice receptionist](/services/ai-voice-receptionist) is tested on accents, bad lines, dogs barking and people who change their mind.

We haven’t found an independent benchmark for how well AI phone systems understand Australian accents. Vendors describe their own systems as natural and accurate, but they sell them. Your own test calls are better evidence.

## Build a test set from real calls

Write down 20 to 50 calls your business actually gets. Include the easy ones and the awkward ones. Ask staff who answer the phone which calls cause trouble.

Then get different people to make the calls. Include older callers, people who speak quickly, and people whose first language isn’t English, if that’s common among your customers.

## What to test

| Test | What to do | What to check |
|---|---|---|
| Accents | Have several people with different accents call | Names, suburbs and numbers written correctly |
| Noise | Call from a car, a café or a worksite | Whether it asks you to repeat, and gets it right |
| Interruptions | Talk over the greeting or change your answer | Whether it stops and listens |
| Speed | Time the gap before it replies | Whether pauses feel awkward |
| Names and suburbs | Use local names that are easy to mishear, such as Indooroopilly or Woolloongabba | Spelling in the summary |
| Handover | Ask for a person | Whether it transfers or takes a message |
| Out of scope | Ask something you don’t offer | Whether it says so, or guesses |

## Names, suburbs and numbers are the hard part

Most mistakes happen with details that have to be exact. A suburb heard wrongly sends a tradie to the wrong address. A phone number with one wrong digit means no call back.

A good set-up reads names, suburbs and numbers back to the caller. Give it a list of the suburbs you serve and the words your industry uses, so it has a better chance of hearing them correctly.

## Response delays

A pause before each reply makes a call feel slow. Time the gap on your test calls, and note any replies that take noticeably longer. If callers start repeating themselves or talking over the AI, the delay is too long.

## Telling callers it’s an AI

The [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) says businesses should make sure public-facing AI tools are clearly identified as AI, where privacy obligations apply. Test that the greeting says so clearly.

Recording rules differ between states. [Sprintlaw](https://sprintlaw.com.au/articles/business-call-recording-laws/), an Australian law firm, recommends telling callers before recording starts. Check that the greeting covers recording too, if calls are recorded. This is general information, not legal advice.

The [ACCC](https://www.accc.gov.au/business/artificial-intelligence-ai-and-consumer-law) says businesses’ consumer law obligations continue when they use AI tools. Include test calls that ask about prices, and check the answers match your price list.

## Do the sum before you buy

Count how many test calls the AI handled correctly. Say it got 42 of 50 right, and four of the eight mistakes were wrong phone numbers. That’s worth fixing before launch. Then compare with your current missed calls. If you miss 20 calls a week and the AI handles most of them well, it may be worth it. Those figures are made up. Use your own test results.

## What it costs

- **$249** gets you a demo that answers as your business, on a test number you can ring.
- **$1,999** sets up one line, with fifty test calls before it goes live.
- **$10,000** covers several lines or locations, with call reviews and tuning for three months.

All prices are one-off and include GST. See [all prices](/pricing).

## Who it suits

It suits any business about to switch on an AI receptionist, especially one with callers from varied backgrounds or noisy places. The $249 demo is enough to run your own tests. Businesses with several lines would test across the $10,000 build.

## When to skip it

- **You haven’t chosen a provider yet.** Testing matters, but first decide whether you need an AI receptionist at all.
- **Your calls are almost all simple and quiet.** A shorter test may be enough.
- **Nobody will review the results.** Tests only help if someone acts on the mistakes.

## Before you switch it on

- Write 20 to 50 test calls based on real ones
- Recruit callers with different accents and speaking styles
- Test from noisy places and bad lines
- Check every summary for names, suburbs and numbers
- Re-test after any change to the greeting or rules

## Frequently asked questions

### How many test calls are enough?
Enough to cover your common calls and your awkward ones. Our $1,999 set-up includes fifty test calls.

### Can it handle strong accents?
Often, but not always. Test with your own callers rather than relying on a vendor’s claim.

### What if it keeps mishearing a suburb?
Add the suburb to its list, and check that it reads details back to callers.

### Should we keep testing after launch?
Yes. Read the summaries each week and add new test calls when you find a mistake.
`),
};
