import { article } from "../markdown";
import type { Post } from "../posts";

export const whatsapp: Post = {
  slug: "whatsapp-and-messenger-ai-for-australian-businesses",
  title: "WhatsApp and Messenger AI for Australian businesses: what it can answer",
  summary: "Customers message businesses at night and on weekends. Here’s what an AI assistant can handle on WhatsApp and Messenger, and where consent rules come in.",
  published: "2027-03-09",
  updated: "2026-12-26",
  service: { label: "Our AI chatbots", href: "/services/ai-chatbots" },
  ...article(`
A WhatsApp or Messenger AI assistant replies to customer messages on those apps using facts you’ve approved. It can answer common questions, take booking or quote details, and pass the chat to a person when it doesn’t know. With us, one assistant across your website, WhatsApp, Messenger and Instagram is the $10,000 build, once, including GST. A website-only chatbot is $1,999. Platform and AI usage fees are extra.

## Customers message where they already are

Many customers would rather send a message than ring or fill in a form. Messages arrive at night, on weekends and while you’re serving someone else. If nobody replies until Monday, some of those customers have moved on.

An [AI chatbot](/services/ai-chatbots) can reply straight away on the channels you connect. It should answer from your own pages, prices and policies, and say when it doesn’t know.

We haven’t found an independent Australian figure for how quickly customers expect a reply on messaging apps. The numbers that circulate often come from messaging and customer service software companies. We sell these assistants, so go by your own response times rather than ours or theirs.

## Count your own messages for two weeks

Look at your WhatsApp Business, Messenger and Instagram inboxes. Count the messages that waited more than a few hours for a reply, and note which were questions, which were booking requests, and which turned into sales.

Then do the sum. Say 25 messages a week wait overnight, six are booking requests, and two of those six book elsewhere before you reply. If a booking leaves $70 in profit, that’s $140 a week, so a $10,000 build takes about 71 weeks to pay for itself, before platform fees. Those figures are made up. If you reply within the hour already, you may not need it.

## What it can answer, and what it shouldn’t

| The message | What the AI does | What your team gets |
|---|---|---|
| “Are you open Sunday?” | Answers from your approved hours | Nothing |
| “Can I book for Thursday?” | Asks for details and offers times if connected | A booking or request |
| “How much for a…” | Gives approved prices, or says it depends | A message if a quote is needed |
| Photo of a broken part | Says a person will look and takes details | The photo and a message |
| Complaint or refund request | Passes it to a person | The chat, marked |
| “Can I talk to someone?” | Hands over | The chat |

Photos, voice notes and forwarded messages are common on these apps. The AI should pass anything it can’t read to a person rather than guess.

## Replying is different from messaging first

Answering someone who messaged you is one thing. Sending messages to people who haven’t asked is another. The [ACMA](https://www.acma.gov.au/avoid-sending-spam) says businesses must have consent before sending marketing emails or messages, identify themselves and make it easy to unsubscribe. The [Spam Act 2003](https://www.legislation.gov.au/C2004A01214/latest/text) sets out those rules.

So use the assistant to reply and follow up on conversations customers started, and get advice before using it for promotions. This is general information, not legal advice.

## Say it’s an AI, and collect less

The [OAIC](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) says businesses should make sure public-facing AI tools such as chatbots are clearly identified as AI, and that privacy obligations cover personal information put into an AI system and what comes out. Ask only for what you need to help.

The [ACCC](https://www.accc.gov.au/business/artificial-intelligence-ai-and-consumer-law) says businesses’ consumer law obligations still apply when they use AI tools. If the assistant quotes a price or makes a promise, you’re responsible for it.

## What it costs

- **$249** gets you a test chatbot trained on up to 20 pages of your website.
- **$1,999** puts a chatbot live on your website.
- **$10,000** gives you one assistant across your website, WhatsApp, Messenger and Instagram, with order or booking lookups.

All prices are one-off and include GST. See [all prices](/pricing).

## Keep one set of answers across channels

If your website chatbot, WhatsApp and Messenger give different answers about prices or hours, customers notice. Keep one set of approved answers and use it on every channel. When something changes, update it once.

It’s also worth deciding who owns the inbox. When the assistant hands over a chat, someone needs to see it quickly. If handover messages sit unread, customers end up waiting twice.

## Who it suits

It suits a business that already gets regular customer messages on WhatsApp, Messenger or Instagram and can’t reply quickly outside hours. That’s the $10,000 build. If your messages mostly come through your website, the $1,999 website chatbot may be enough.

## When to skip it

- **You get a few messages a week.** Notifications on your phone and saved replies will do.
- **Your prices and policies aren’t written down.** The assistant needs approved answers first.
- **Nobody can take over chats.** Handover only works if someone picks up.

## Before you switch it on

- Collect the questions customers actually send, and write approved answers
- Decide which chats go to a person, such as complaints and refunds
- Write the opening line that says it’s an AI assistant
- Check your privacy policy mentions the assistant
- Test with a photo, a voice note, a typo-filled message and a request for a discount

## Frequently asked questions

### Do I need a WhatsApp Business account?
Usually, yes. We’ll check your accounts and what each platform allows before you pay for anything.

### Can it reply in other languages?
It can often understand and reply in other languages, but test it with real messages from your customers before relying on it.

### Can my team take over a chat?
Yes. When a chat is handed over, a person replies from the same inbox.

### Can it send promotions?
Only with consent, and only within the spam rules. We’d set it up for replies first.
`),
};
