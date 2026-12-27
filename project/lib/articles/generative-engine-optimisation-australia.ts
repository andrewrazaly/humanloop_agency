import { article } from "../markdown";
import type { Post } from "../posts";

export const geo: Post = {
  slug: "generative-engine-optimisation-australia",
  title: "Generative engine optimisation (GEO): what’s real and what’s hype",
  summary: "GEO, AEO, LLM SEO. Three names for getting quoted by AI tools. Here’s what Google says you need, what you can ignore, and how to spot a bad pitch.",
  published: "2027-07-06",
  updated: "2026-12-27",
  service: { label: "Our AI search visibility", href: "/services/ai-search-visibility" },
  ...article(`
Generative engine optimisation (GEO) means helping AI tools such as ChatGPT, Perplexity and Google’s AI answers find your business, get the facts right and quote you. You’ll also see it called answer engine optimisation (AEO) or LLM SEO. Most of it is good SEO with accurate facts. With us, a report on what AI tools say about you now costs $249, once, including GST.

## What Google says

Google has published a [guide to its AI features in search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). It’s worth reading before you pay anyone, including us. In short:

- There are no extra technical requirements to appear in its AI answers
- You don’t need special files. Google Search ignores llms.txt
- You don’t need special schema markup for AI answers, though schema still helps with other search features
- You don’t need to chop your pages into little chunks

Other AI tools work in their own ways and publish less about it. Nobody outside those companies can promise you a place in the answer.

## GEO and SEO, side by side

| | SEO | GEO |
|---|---|---|
| The aim | Someone clicks your link | An AI tool names you and gets it right |
| What it needs | Pages that load, get indexed and answer the question | The same, plus facts that match everywhere |
| How you check | Search Console: clicks, views, position | Ask the tools the same questions each month |
| How sure you can be | Fairly. The data is yours | Less. Answers change from one day to the next |

## Real, or hype?

| The pitch | Our view |
|---|---|
| “Put your prices and service area in plain words” | Real. A tool can’t quote what you don’t say |
| “Fix wrong facts on listings and directories” | Real. Old details get repeated |
| “Publish something only you know” | Real. It gives people and tools a reason to cite you |
| “You need an llms.txt file” | Optional. We have one, because some other tools may read it. It isn’t a ranking trick |
| “We’ll make 500 pages, one for each question” | Avoid. Google treats mass pages made to manipulate results as spam |
| “Guaranteed to appear in ChatGPT” | Walk away |

## Write a page worth quoting

Take your main service page and check it for five things:

1. The first two sentences say what you do, where and who for
2. The price is there, or at least what it depends on
3. There’s something only you could write: a real job, a photo, a mistake you see often
4. Any claim has a source or an example beside it
5. Your name, address and phone number match your Google Business Profile

This helps a person as much as a machine. That’s usually a good sign.

## Check who you’re blocking

Look at the robots.txt file on your website. Some sites block AI tools without meaning to. There are two kinds of visitor to think about: those that look things up to answer someone now, and those that collect pages to train a model. You can allow one and not the other. We allow both. It’s your decision.

## What it costs with us

- **$249** asks ten customer questions across four AI tools, and shows who gets named and the three fixes to make first.
- **$1,999** corrects your main business listings and writes or rewrites five pages, with 30 questions tracked for three months.
- **$10,000** covers 20 pages and a piece of original research, with 100 questions tracked weekly for six months.

You pay once, including GST. See [all prices](/pricing).

## When to skip it

- Google hasn’t indexed your site. Fix that first.
- Your prices or services are about to change
- Your customers come by word of mouth and you’re busy enough

Want to do it yourself? Work through [our checklist for your own site](/blog/ai-search-visibility-and-llm-seo-australia).

## Frequently asked questions

### Is GEO replacing SEO?
No. For Google, its own guide says the usual SEO basics are what count. GEO is mostly a new name for doing them well, plus keeping an eye on what AI tools say.

### Do I need an llms.txt file?
Not for Google, which ignores it. It does no harm, and some other tools may use it. Don’t pay much for one.

### How long does it take?
It varies. A corrected fact can show up quickly in one tool and slowly in another. Check monthly, and be wary of anyone who gives you a date.

### Can I see visits from ChatGPT in Google Analytics?
Often, yes. Look for sources such as chatgpt.com or perplexity.ai in your traffic reports. Some visits won’t carry a source, so treat it as a minimum.
`),
};
