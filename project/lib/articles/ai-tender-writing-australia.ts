import { article } from "../markdown";
import type { Post } from "../posts";

export const tenderWriting: Post = {
  slug: "ai-tender-writing-australia",
  title: "AI tender writing in Australia: find your best answers, then check every one",
  summary: "You’ve answered this question before, in a bid from two years ago. Here’s how AI finds it and drafts the rest, without making anything up.",
  published: "2026-12-28",
  updated: "2026-12-28",
  service: { label: "Our proposals and tenders", href: "/services/tender-writing" },
  ...article(`
AI tender writing means using an agent to read the request, list everything it asks for, find your best past answers and write a first draft. Your team checks the facts, sets the price and decides how to win. With us, a go or no-go sheet for one tender costs $249, and a first draft costs $1,999, once, including GST.

## Why AI answers lose marks

Assessors score evidence. “We are committed to delivering quality outcomes” has none in it. “We resurfaced 14 car parks for two councils in 2025, each finished on time” does.

A chatbot will write the first sentence all day. It can’t write the second unless you’ve told it, and it may invent it if you haven’t. That’s the real risk: a made-up project, certificate or number in a document you’ve signed.

## Who does what

| The stage | What the agent does | What your team does |
|---|---|---|
| Should we bid? | Lists every requirement, date and attachment | Decides, in an hour rather than a day |
| Finding evidence | Searches past bids, CVs and policies | Fills the gaps it couldn’t |
| First draft | Answers in their order, within the word limit | Adds the detail only you know |
| Price and risk | Nothing | All of it |
| Final check | Ticks off each question and attachment | Reads it start to finish and signs |

## Four rules

1. **Gaps stay blank.** If it can’t find the insurance expiry date, it writes “needs input”. It never guesses.
2. **Every claim has a source.** You should be able to click from the draft to the document it came from.
3. **Check whether you have to say so.** Some buyers want to know if you used AI in the bid, or plan to use it on the job. Read the conditions and answer truthfully.
4. **Leave room.** Draft to about 85% of the word limit, so your team can add the good bits.

## Build the library first

The draft is only as good as what it can find. Before the next tender lands, put these in one folder:

- Your best three to five bids, with the winners marked
- Current insurance, licences and certificates, with expiry dates
- One-page CVs for the people you’d put forward
- Five short project write-ups: client, place, size, dates and result
- Safety, quality and environmental policies
- Facts on local staff, apprentices and suppliers

Even if you never use AI, that folder will save you a weekend.

## Is it worth it?

Say you bid six times a year, and each one takes 40 hours. If a good library and first draft save 12 of those, that’s 72 hours a year. At $60 an hour, that’s $4,320. Those figures are made up, and the time only counts if you use it to write better answers or bid on work that suits you.

Bidding on more isn’t the goal. Bidding on the right ones is, which is why we start with go or no-go.

## Keep it confidential

Past bids hold prices, names and other people’s information. Ask where the files are stored, who can see them and whether they’re used for training. Some tender documents also limit who you can share them with, so check before you upload one.

## What it costs with us

- **$249** gets you a go or no-go sheet: every requirement and deadline, what you meet and what you don’t.
- **$1,999** gets you a first draft of one tender, with up to 15 answers from past bids and a gap list on day one.
- **$10,000** builds a library of up to 30 past bids and a drafting system, with three live tenders supported.

You pay once, including GST. AI usage is paid to the provider. See [all prices](/pricing).

## When to skip it

- You’ve never bid before. There’s nothing to draw on yet, so write the first one yourself.
- The tender closes on Friday and your documents are all over the place
- You’re bidding because it’s there, not because it suits you

## Frequently asked questions

### Can AI write the whole tender?
It can draft most of the words. It can’t know what you did on site, what you’ll charge or why you’re the right choice. Those are what win.

### Will the buyer know we used AI?
They may ask, so check the conditions. They’ll certainly notice if an answer is vague or wrong, whoever wrote it.

### Do we still need a tender writer?
For a big or complicated bid, a good one is worth it. An agent does the finding and the first draft, and that leaves them more time on strategy.

### Can it read a 150-page tender document?
Yes, if the file is readable. We’d still have a person check the list of requirements against the original, because one missed item can rule you out.
`),
};
