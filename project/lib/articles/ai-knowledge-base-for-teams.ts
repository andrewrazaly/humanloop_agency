import { article } from "../markdown";
import type { Post } from "../posts";

export const knowledgeBase: Post = {
  slug: "ai-knowledge-base-for-teams",
  title: "AI knowledge base for teams: one search box that shows its source",
  summary: "Everyone asks the same person where things are. Here’s how to put your manuals and policies behind one search box, and the tidy-up to do first.",
  published: "2026-12-28",
  updated: "2026-12-28",
  service: { label: "Our company knowledge assistant", href: "/services/ai-knowledge-base" },
  ...article(`
An AI knowledge base is a search box for your own documents. Staff ask a question in normal words and get an answer from your policies, manuals or past jobs, with a link to the page it came from. If the answer isn’t there, it says so. With us, a test on ten documents costs $249, and one team’s documents cost $1,999, once, including GST.

## The person everyone asks

Every business has one. They know where the warranty form is, which price list is current and how the alarm works. When they’re on leave, work slows down.

Ask that person to keep a tally for a week: every question, and how long it took. That list tells you whether this is worth doing, and it becomes your test later.

## Why most attempts fail

Someone connects the whole shared drive and hopes. Then it quotes the 2023 price list, or shows the payroll file to the new apprentice.

| The problem | The fix |
|---|---|
| Three versions of the same policy | Keep one, archive the rest |
| It fills a gap with a guess | It answers only from your documents, or says “not found” |
| Staff see things they shouldn’t | It follows the same permissions as the files |
| Nobody trusts the answer | Every answer links to the page |
| It’s out of date by winter | Each folder has a named owner |

## The tidy-up that comes first

This part isn’t glamorous, and it matters more than the software.

1. Choose the folders that count. Leave the rest out.
2. Move old versions to an archive it can’t read.
3. Put HR, pay and board papers behind their own lock.
4. Give each folder an owner.
5. Write down the five things that are only in someone’s head.

The last one is worth doing even if you never buy anything.

## Test it with questions you know the answer to

Take 20 questions from the tally. Write down the right answer to each, then ask the system.

Include some traps: one with no answer in the documents, one where an old policy says something different, and one a junior shouldn’t be able to see. If it guesses, or shows what it shouldn’t, it isn’t ready.

## Is it worth it?

Say eight staff each lose 15 minutes a day looking for things or asking. That’s ten hours a week. If a good search box saves a third of it, you get back a bit over three hours, or about $150 a week at $45 an hour. A $1,999 set-up takes about 13 weeks to pay for itself. Those figures are made up. Your tally will give you better ones.

## Keep an eye on what goes in

Your documents may hold customer or staff details. The OAIC has [guidance on using AI products with personal information](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products). Ask any provider whether your files are used for training, where they’re kept and how you delete them. This is general information, not legal advice.

## What it costs with us

- **$249** tests ten documents, with links to the source and a list of gaps and contradictions.
- **$1,999** covers one team: up to 150 documents, in Teams, Slack or a web page, tested with 50 real questions.
- **$10,000** covers the whole company, follows who’s allowed to see what, and updates as documents change.

You pay once, including GST. Hosting and AI usage are paid to those providers. See [all prices](/pricing).

## When to skip it

- **Nothing is written down.** Start by recording your best person explaining five jobs.
- **You have 20 tidy documents.** A well-named shared folder is enough.
- **Nobody will keep it current.** It’ll give last year’s answer with great confidence.

If the real problem is reading documents that arrive from outside, you want [document processing](/services/document-processing) instead.

## Frequently asked questions

### Will our documents train someone else’s AI?
They shouldn’t. It depends on the provider and the plan, so get it in writing before you upload anything.

### What files can it read?
Usually PDFs, Word documents, Google Docs, web pages and spreadsheets. Scans can work if they’re clear. The $249 test shows you with your own files.

### What happens when a policy changes?
Someone replaces the file. In the $10,000 set-up it updates itself as documents change. In the smaller ones, ask us how often it refreshes before you start.

### How do we know if people use it?
Look at the question log. The questions it couldn’t answer are the useful ones, because they show what you haven’t written down.
`),
};
