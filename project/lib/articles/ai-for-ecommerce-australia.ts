import { article } from "../markdown";
import type { Post } from "../posts";

export const ecommerce: Post = {
  slug: "ai-for-ecommerce-australia",
  title: "AI for ecommerce in Australia: four jobs worth handing over",
  summary: "“Where’s my order?” for the ninth time today. Here’s where AI helps a small online store, where it can hurt you, and when to leave it alone.",
  published: "2026-12-28",
  updated: "2026-12-28",
  service: { label: "How we work with online stores", href: "/industries/online-stores" },
  ...article(`
AI for ecommerce helps most with four repeat jobs: answering order questions, preparing product photos, writing listings, and following up reviews. A person still approves refunds, checks each photo against the product and signs off claims. With us, a first test of any one of these costs $249, and a full set-up costs $1,999, once, including GST.

## Four jobs worth handing over

| The job | What the agent does | What you check |
|---|---|---|
| Order questions | Looks up the order and drafts the reply | Refunds, damaged goods and upset customers |
| Product photos | Turns phone photos into clean images in one style | The colour, label, size and shape match the real thing |
| Listings | Writes titles and descriptions from the supplier sheet | Specs, sizes and any claim about what it does |
| Reviews | Asks for them, and drafts replies | Every reply to an unhappy customer |

These are separate set-ups: [customer support](/services/ai-customer-support), [product photos and listings](/services/ai-product-photography) and [reviews](/services/review-management). Pick one. If the problem is traffic, not admin, start with [social ads](/services/paid-social-ads). If a rival keeps beating you on price, start with [competitor tracking](/services/competitor-research).

## Which one first?

Look at last week.

- **More than an hour a day on email?** Start with order questions.
- **Boxes of stock not online yet?** Start with photos and listings.
- **Plenty of sales but few reviews?** Start with review requests.

Then do the sum. Say you answer 60 order emails a week at four minutes each. That’s four hours. If drafts halve it, you get two hours back, or about $80 a week at $40 an hour. A $1,999 set-up takes around 25 weeks to pay for itself. Those figures are made up, but they show why it pays to count first. At ten emails a week, it wouldn’t be worth it.

## Where it can get you in trouble

Consumer law applies to what your AI writes, the same as anything else in your store. The ACCC has a page on [AI and consumer law](https://www.accc.gov.au/business/artificial-intelligence-ai-and-consumer-law), and another on [when customers can get a repair, replacement or refund](https://www.accc.gov.au/consumers/problem-with-a-product-or-service-you-bought/repair-replace-refund-cancel).

1. **Photos must match the box.** Change the background and the light. Never the product.
2. **No invented specs.** If the supplier sheet doesn’t say it’s waterproof, the listing doesn’t either.
3. **No “sorry, no refunds”.** A bot that tells someone they have no rights can mislead them. Refunds go to a person.
4. **No pretend customers.** AI presenters are fine. Fake testimonials aren’t.

Using AI people in your ads? Read [the rules in Australia](/blog/ai-ugc-ads-australia-rules) first.

This is general information, not legal advice.

## How to tell if it’s working

Write these down before you start, then again after a month:

- Hours a week spent on support email
- Replies sent without changes, and replies you had to rewrite
- Days from a box arriving to the product being live
- Returns because “it didn’t look like the photo”

If the last one goes up, stop and fix the photos.

## When to skip it

- **You’re small.** Under about ten customer emails a day, answer them yourself. You’ll learn what to fix.
- **You sell five products.** One good photo shoot will do.
- **Your stock count is wrong.** A quick reply with the wrong answer is worse than a slow one.

## What it costs with us

- **$249** tests one job: a look at 100 support tickets, or five products photographed and written up.
- **$1,999** sets one up: drafted replies for your top five topics, or 50 products loaded as drafts.
- **$10,000** covers the whole support inbox, or up to 400 products with a system for new stock.

You pay once, including GST. Apps and AI usage are paid to those providers. See [all prices](/pricing).

## Frequently asked questions

### Do AI product photos look fake?
They can. Starting from a real photo and changing only the setting helps a lot. Compare each one with the product in your hand before it goes live.

### Can it look up tracking?
Often, if your store or delivery system lets us read it. Tell us what you use and we’ll check before you pay for anything.

### Will AI descriptions hurt our Google ranking?
Google looks at whether a page is helpful, not how it was made. Hundreds of thin, near-identical descriptions won’t help you. Real sizes, materials and answers will.

### Does it work with Shopify and WooCommerce?
Yes, both are common set-ups for product listings. If you’re on something else, ask us first.
`),
};
