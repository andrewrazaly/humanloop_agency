import { article } from "../markdown";
import type { Post } from "../posts";

export const lawFirms: Post = {
  slug: "ai-for-law-firms-australia",
  title: "AI for law firms in Australia: which jobs are safe, and which aren’t",
  summary: "AI can sort enquiries and build a chronology. It can also invent a case. Here’s how to draw the line, with a solicitor checking every step.",
  published: "2027-01-26",
  updated: "2026-12-27",
  service: { label: "How we work with law firms", href: "/industries/law-firms" },
  ...article(`
AI for law firms is safest on the work around the advice: sorting enquiries, pulling dates out of documents, finding your own precedents and drafting routine updates. Legal reasoning, citations and advice stay with a solicitor. With us, a test on 25 of your documents costs $249, and reading one type of document costs $1,999, once, including GST.

## The risk everyone has heard about

Chatbots invent cases. The [Queensland Courts’ guide to generative AI](https://www.courts.qld.gov.au/going-to-court/using-generative-ai) warns that they can make up cases, citations and quotes.

That’s a good reason to keep AI away from research by memory. It isn’t a reason to have a solicitor retype dates from a lease. The difference is whether the answer can be checked against a page in front of you.

## Safe, with a check, and off limits

| The job | Use AI? | Who checks |
|---|---|---|
| Taking details from a new enquiry | Yes | A solicitor clears conflicts and decides whether to act |
| Building a chronology from client documents | Yes, with a page number beside each entry | A solicitor checks each page |
| Finding clauses in your own precedents | Yes, with a link to the source | The person using the clause |
| Routine updates to clients | Yes, as a draft | A solicitor reads and sends it |
| Finding case law from the AI’s memory | No | Use a legal database |
| Advice, or anything filed in court | No | That’s the practitioner’s work |

## An example: a 65-page lease

A paralegal drops a lease into the system. It returns a sheet with the start date, the rent reviews, who pays outgoings, the relocation clause and the make-good terms. Beside each one is the clause and page number.

The solicitor opens each page, checks it, and spends the rest of the time on what it means for the client. This is an example of how it would run, not a client’s result.

## Confidentiality comes first

The Queensland Law Society has a [guidance statement on AI in legal practice](https://www.qls.com.au/practising-law-in-qld/ethics/guidance-statements/no-37-artificial-intelligence-in-legal-practice). If you practise in another state, read your own society’s guidance, and any practice notes from the courts you appear in.

Before a client document goes near a tool, get these answers in writing:

1. Is anything we upload used to train a model?
2. Where is it processed and stored, and for how long?
3. Who at the provider can see it?
4. Can staff on one matter see files from another?

Keep client facts out of free chat tools. Ask your insurer whether they have a view, too. This is general information, not legal advice.

## Where to start

Start with one job that happens every week and is easy to check. For a property practice that might be contract dates. For a litigation team, a first chronology. For most firms it’s enquiries, because they arrive when everyone’s in court.

Our [document processing](/services/document-processing) covers the first two, and [lead management](/services/lead-management) covers enquiries.

## What it costs with us

- **$249** tests 25 of your documents, pulling five details from each, with page links and an error rate checked by a person.
- **$1,999** reads one type of document automatically, with up to 25 details from each and odd items flagged.
- **$10,000** sorts and checks up to eight types of document, with access, storage and deletion rules set up.

You pay once, including GST. Software and AI usage are paid to those providers. See [all prices](/pricing).

## When to skip it

- Nobody has time to check the output against the page
- Your files are mostly handwritten or poor scans
- Your client’s terms rule it out. Some do, so check the engagement.

## Frequently asked questions

### Are Australian solicitors allowed to use AI?
There’s no general ban that we know of, but your duties don’t change: confidentiality, competence, supervision and honesty to the court. Check your law society’s guidance and the rules of the court you’re in.

### Does it connect to LEAP, Smokeball or Actionstep?
It depends on what access your system and plan allow. Tell us which one you use and we’ll check before you pay for anything.

### How do you stop it making things up?
It only reads the documents you give it, and it has to show the page for every answer. If it can’t find something, it says so. A solicitor still checks.

### Can we test it without real client files?
Yes. Start with documents that have names and details removed, or old matters where you have permission.
`),
};
