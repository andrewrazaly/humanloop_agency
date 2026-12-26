import { article } from "../markdown";
import type { Post } from "../posts";

export const acccAi: Post = {
  slug: "accc-consumer-law-and-ai-customer-service",
  title: "ACCC consumer law and AI customer service: what your chatbot or phone AI can say",
  summary: "If an AI answers your customers, you’re still responsible for what it says. Here’s what the ACCC expects, with examples of risky answers.",
  published: "2027-03-11",
  updated: "2026-12-26",
  service: { label: "Our AI customer support", href: "/services/ai-customer-support" },
  ...article(`
Under Australian Consumer Law, a business is responsible for what its AI customer service says, whether that’s a chatbot, a phone assistant or drafted email replies. Prices must be accurate, claims must be true, and customers keep their rights when something goes wrong. With us, drafted replies for your top five support topics cost $1,999, once, including GST, and a review of 100 tickets costs $249.

## The AI speaks for your business

When a customer asks your chatbot about a refund, they treat the answer as yours. If it’s wrong, the fact that software wrote it doesn’t help much.

The [ACCC](https://www.accc.gov.au/business/artificial-intelligence-ai-and-consumer-law) says consumer rights still apply when consumers interact with AI, and businesses’ obligations continue when they use AI tools. It also says people shouldn’t rely only on AI for important or high-value decisions.

This is general information, not legal advice. If you’re unsure about a specific answer your AI gives, ask a lawyer.

## Four places AI customer service goes wrong

Most problems come from the AI saying something the business wouldn’t say itself.

1. **Wrong prices.** It quotes an old price, leaves out a fee, or offers a discount nobody approved.
2. **Wrong refund answers.** It tells a customer they can’t get a refund when consumer guarantees may apply.
3. **Made-up claims.** It describes a feature, delivery time or warranty the product doesn’t have.
4. **Hiding that it’s AI.** The customer thinks they’re talking to a person.

## Prices have to be right

The ACCC’s page on [price displays](https://www.accc.gov.au/business/pricing/price-displays) says businesses must communicate clear and accurate prices before consumers book, order or buy, and lists AI tools among the ways prices are communicated. It also says a displayed price must include taxes and unavoidable fees.

So give your AI a price list you control, and don’t let it calculate discounts. If a price changes, update the list the same day.

## Refunds and consumer guarantees

The ACCC explains that when a product or service doesn’t meet [consumer guarantees](https://www.accc.gov.au/consumers/problem-with-a-product-or-service-you-bought/repair-replace-refund-cancel), the business must offer a solution. It also says businesses must not tell consumers to take the problem to the manufacturer.

An AI that says “no refunds on sale items” or “contact the manufacturer” can mislead customers about their rights. Refund and warranty questions should go to a person, or follow wording your team has approved.

## Claims must be true

The ACCC says claims about products or services must be [accurate, truthful and based on reasonable grounds](https://www.accc.gov.au/business/advertising-and-promotions/false-or-misleading-claims), and that it makes no difference whether a business intended to mislead. An AI that fills gaps with plausible details can create a claim nobody checked.

| Customer question | Risky AI answer | Safer set-up |
|---|---|---|
| “How much is delivery?” | Guesses from an old page | Reads the current delivery table, or says it depends |
| “Can I get a refund?” | “No, all sales are final” | Explains the process and passes it to a person |
| “Is this waterproof?” | Invents a rating | Quotes the product specification only |
| “Am I talking to a person?” | Dodges the question | Says it’s an AI assistant |

## Keep a record

Save the chats, calls and drafts. If a customer complains about an answer, the log shows what was said and which information it came from. It also shows which answers need fixing.

Our [AI customer support](/services/ai-customer-support) drafts replies for your team to check, with rules for refunds and upset customers. Starting with drafts, rather than automatic replies, makes it easier to catch risky answers.

## Do the sum before you buy

Count the support messages from last month that asked about prices, refunds or product details. Say there are 60, and checking each draft takes one minute instead of four minutes to write. That’s three hours saved. At $40 an hour, it’s $120 a month, so a $1,999 set-up takes about 17 months to pay for itself. Those figures are made up. The value may be higher if wrong answers have already caused refunds or complaints.

## Who it suits

It suits a business that gets regular support questions about prices, orders, refunds or product details, and wants drafts checked by a person before they go out. That’s the $1,999 set-up. A business with a large inbox across several systems would need the $10,000 build.

## When to skip it

- **You get a few support emails a week.** Templates and a clear returns page will do.
- **Your policies conflict with consumer guarantees.** Fix the policies first, or the AI will repeat the problem.
- **Nobody can review drafts.** Drafts only help if someone reads them.

## Test it before anyone else does

- Ask about a refund on a sale item
- Ask for a price, then check it against your current price list
- Ask whether you’re talking to a person
- Ask about a product feature that isn’t on the page
- Ask for a discount and see whether it offers one

## Frequently asked questions

### Do we have to tell customers they’re talking to AI?
The OAIC says public-facing AI tools should be clearly identified as AI where privacy law applies. We’d always say so.

### Can the AI approve refunds?
We’d start with no. Refunds involve money and legal rights, so a person should decide.

### What if the AI makes a mistake?
Correct it with the customer, check the log, and fix the source or rule that caused it.

### Does this apply to phone assistants too?
Yes. Consumer law applies to what your business tells customers, whatever the channel.
`),
};
