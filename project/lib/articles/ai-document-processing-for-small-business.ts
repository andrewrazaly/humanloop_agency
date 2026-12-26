import { article } from "../markdown";
import type { Post } from "../posts";

export const documents: Post = {
  slug: "ai-document-processing-for-small-business",
  title: "AI document processing for small business: forms, orders and PDFs without retyping",
  summary: "Orders, forms and PDFs arrive in different layouts, and someone retypes them. Here’s what AI document processing can read, and what still needs checking.",
  published: "2027-04-22",
  updated: "2026-12-26",
  service: { label: "Our document processing", href: "/services/document-processing" },
  ...article(`
AI document processing reads incoming documents such as order forms, applications, delivery dockets and PDFs, pulls out the details you need, and puts them into your spreadsheet, CRM or system as drafts. A person checks anything unclear before it’s used. With us, a test on 25 of your documents costs $249, and one type of document read automatically costs $1,999, once, including GST. Software and AI usage costs are extra.

## Retyping is where mistakes creep in

Many small businesses receive the same kinds of documents again and again. A wholesaler gets purchase orders by email. A training provider gets enrolment forms. A builder gets supplier quotes and delivery dockets.

Someone opens each one and types the details into another system. It’s slow, and typos in quantities, dates or reference numbers cause problems later.

[Document processing](/services/document-processing) reads each document and fills in the fields for you. It flags anything it isn’t sure about.

We haven’t found an independent Australian figure for how accurate AI document reading is across different document types. Software vendors publish accuracy claims, often from their own tests. Test it on your own documents.

## Count your own documents for a month

Count how many documents of one type you received last month, and time how long ten of them take to enter.

Then do the sum. Say you receive 150 order forms a month, each takes three minutes to enter, and checking a draft takes one minute. That’s five hours saved. At $40 an hour, it’s $200 a month, so a $1,999 set-up takes about ten months to pay for itself, before software costs. Those figures are made up. If you receive 20 documents a month, it may not be worth it.

## What it can read, and what needs checking

| Document | What can be extracted | What to check |
|---|---|---|
| Purchase order | Customer, items, quantities, delivery date | Quantities and product codes |
| Enrolment or application form | Name, contact details, selections | Handwriting and missing fields |
| Delivery docket | Supplier, items, quantities | Differences from the order |
| Supplier quote | Prices, dates, terms | Expiry dates and exclusions |
| Scanned paper form | Typed and some handwritten fields | Anything faint or unclear |

Handwriting, poor scans and unusual layouts cause most errors. A good set-up flags low-confidence fields instead of guessing.

## Test it on your own documents

Before committing, run a sample of your real documents through a test. Compare the extracted details with what your staff entered. Count the errors, and look at which fields cause them.

Our $249 test covers 25 of your documents, which is enough to see whether one document type is worth automating.

## Records and privacy

The [ATO’s record-keeping guidance](https://www.ato.gov.au/businesses-and-organisations/preparing-lodging-and-paying/record-keeping-for-business) covers keeping business records. Keep the original documents, not just the extracted data.

Some documents contain personal information, such as applications and enrolment forms. The [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) says organisations adopting AI products should check who will have access to personal information put into them, and whether the product suits the intended use. This is general information, not legal advice.

[business.gov.au](https://business.gov.au/online-and-digital/cyber-security/protect-your-customers-information) says that under the Privacy Act 1988, businesses may be required to protect customers’ personal information from theft, misuse, loss and unauthorised access. Limit who can access stored documents.

## What it costs

- **$249** tests 25 of your documents.
- **$1,999** reads one type of document automatically.
- **$10,000** sorts and checks mixed documents at volume.

All prices are one-off and include GST. See [all prices](/pricing).

## Agree what “correct” means

Before testing, decide which fields must be exact. A wrong quantity on an order matters more than a slightly different product description. Set the checks around the fields that cause problems.

Decide too what happens when a document is missing information. The automation should flag it for a person, rather than leaving a blank field that nobody notices.

Keep a count of flagged documents each week. If the number grows, a supplier may have changed their layout, and the set-up may need adjusting.

If staff spend time fixing drafts, count that time in your savings. Automation that creates lots of corrections saves less than it seems.

Some businesses receive documents in more than one language, or with supplier codes instead of product names. Tell whoever sets up the automation about these, so the test includes them.

Start with documents that arrive in a similar layout each time. Once those work well, you can decide whether less consistent documents are worth adding.

## Who it suits

It suits a business that receives many documents of the same type each month and has someone retyping them. That’s the $1,999 set-up. A business with many document types at higher volume would need the $10,000 build.

## When to skip it

- **You receive a few documents a week.** Retyping is quicker than setting up automation.
- **Your customers can use an online form.** Structured forms avoid reading documents at all.
- **Every document is different.** Mixed, one-off documents are harder to read reliably.

## Before you switch it on

- Pick one document type that arrives often
- Collect a sample, including poor scans and handwritten ones
- List the fields you need and where they should go
- Decide who checks flagged fields
- Compare test results with what staff entered

## Frequently asked questions

### Can it read handwriting?
Sometimes. Clear handwriting works better than rushed notes, and unclear fields are flagged.

### Where do the details go?
Into the spreadsheet, CRM or system you choose, as drafts for checking.

### Does it keep the original document?
Yes. Keep originals so you can check extracted details later.

### Can it handle several document types?
Yes, on the $10,000 build, which sorts and checks mixed documents at volume.
`),
};
