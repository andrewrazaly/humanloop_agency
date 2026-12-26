import { article } from "../markdown";
import type { Post } from "../posts";

export const xeroBills: Post = {
  slug: "supplier-bill-automation-for-xero",
  title: "Supplier bill automation for Xero: less typing, and a check for fake invoices",
  summary: "Bills arrive as PDFs, photos and portal links. Here’s how automation can draft them in Xero for your bookkeeper, and why changed bank details should stop the bill.",
  published: "2027-03-18",
  updated: "2026-12-26",
  service: { label: "Our bills and receipts processing", href: "/services/invoice-processing" },
  ...article(`
Supplier bill automation for Xero collects bills from email, photos and supplier portals, reads the supplier, amounts, GST and dates, and puts them into Xero as drafts. Your bookkeeper checks and approves each one, and nobody retypes the details. With us it costs $249 to test on 20 of your own bills, or $1,999 to connect one inbox to Xero, once, including GST. Software costs are extra.

## Typing bills is slow, and mistakes cost more

Supplier bills don’t arrive in one format. Some are PDFs, some are photos of paper dockets, and some are links to a portal. Someone opens each one, types the details and codes it.

The bigger risk is paying the wrong account. A fake invoice that looks like a real supplier’s, with changed bank details, can be paid before anyone notices.

[Bills and receipts processing](/services/invoice-processing) reads each bill and drafts it in your accounts. It also flags duplicates and changed bank details for a person to check.

We haven’t found an independent Australian figure for how long small businesses spend entering bills. Accounting software companies publish time-saving claims, but they sell the tools. Time your own month.

## Count your own bills for a month

Count the supplier bills you received last month and time how long ten of them take to enter. Multiply to estimate the month.

Then do the sum. Say you get 80 bills a month, each takes four minutes to enter, and checking a draft takes one minute. That’s four hours saved. At $45 an hour, it’s $180 a month, so a $1,999 set-up takes about 11 months to pay for itself, before software costs. Those figures are made up. If you get 15 bills a month, it probably isn’t worth it.

## What gets checked before approval

| Check | What the automation does | Who decides |
|---|---|---|
| Supplier | Matches the bill to an existing supplier | Bookkeeper if it’s new |
| Amounts and GST | Reads totals and GST, and flags mismatches | Bookkeeper |
| Duplicate | Flags a bill with the same number or amount | Bookkeeper |
| Bank details | Stops the bill if details differ from last time | A person confirms with the supplier |
| Coding | Suggests an account from past bills | Bookkeeper approves |
| Purchase order | Matches if you use purchase orders | A person if they don’t match |

## Changed bank details should stop the bill

[business.gov.au](https://business.gov.au/online-and-digital/cyber-security/cyber-security-and-your-business) warns that scammers use a range of methods to get payments or personal information from businesses. A bill with new bank details should never be paid on the strength of the email alone.

The safe habit is to ring the supplier on a number you already have, not one printed on the new bill, and confirm the change. Automation can flag the change. A person makes the call.

## GST and records

The [ATO](https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/tax-invoices) explains what a tax invoice must include. If a bill is missing details, the draft should be flagged rather than guessed.

The ATO’s [record-keeping guidance](https://www.ato.gov.au/businesses-and-organisations/preparing-lodging-and-paying/record-keeping-for-business) covers keeping business records. Keep the original bill, not just the extracted data, so you can check it later. This is general information, not tax advice.

## What it costs

- **$249** tests 20 of your own bills and compares the results with what your bookkeeper did.
- **$1,999** connects one inbox to Xero, MYOB or QuickBooks, learns coding from your history and flags duplicates and changed bank details.
- **$10,000** adds purchase order matching, approval steps by amount, and several entities or locations.

All prices are one-off and include GST. See [all prices](/pricing).

## Photos, portals and messy bills

Bills come in many shapes. A clear PDF from a regular supplier is easy to read. A photo of a crumpled docket from a servo is harder. The automation should flag anything it can’t read clearly, rather than filling in a guess.

Supplier portals add another step, because someone has to log in and download the bill. If most of your bills come through portals, check whether they can be forwarded to the inbox the automation reads.

Start with your regular suppliers. Their bills follow the same layout each time, so the results are easier to check.

Ask your bookkeeper which suppliers send the messiest bills. Those are the ones to test first, because they show whether the automation can cope with your real paperwork.

## Who it suits

It suits a business that receives dozens of supplier bills a month across email and photos, and has a bookkeeper who checks the accounts. That’s the $1,999 set-up. A business with purchase orders, several entities or approval levels would need the $10,000 build.

## When to skip it

- **You get a handful of bills a month.** Entering them by hand is quicker than setting up automation.
- **Your suppliers send bills in a format your software already imports.** Check those features first.
- **Nobody reviews drafts.** Drafts still need a person to approve them.

## Before you switch it on

- Collect a month of bills in all the formats you receive
- List your suppliers and their usual account codes
- Decide who confirms changed bank details, and how
- Agree who approves drafts, and by when
- Test on past bills and compare with what your bookkeeper entered

## Frequently asked questions

### Does it pay the bills?
No. It drafts them in your accounts. Payment stays with you.

### Does it replace our bookkeeper?
No. It takes away the typing. Your bookkeeper still checks, codes and approves.

### Can it read handwritten dockets?
Sometimes, but less reliably than printed bills. Anything unclear is flagged for a person.

### Does it work with MYOB or QuickBooks?
Yes, the $1,999 set-up connects one inbox to Xero, MYOB or QuickBooks.
`),
};
