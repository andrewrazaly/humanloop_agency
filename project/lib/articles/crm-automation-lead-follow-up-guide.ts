import { article } from "../markdown";
import type { Post } from "../posts";

export const crmFollowUp: Post = {
  slug: "crm-automation-lead-follow-up-guide",
  title: "CRM automation: a follow-up plan that stops when people reply",
  summary: "Most leads don’t say no. They just stop hearing from you. Here’s a simple follow-up plan, and the CRM clean-up to do before you automate it.",
  published: "2026-12-28",
  updated: "2026-12-28",
  service: { label: "Our lead management", href: "/services/lead-management" },
  ...article(`
CRM automation puts every enquiry into one list, drafts the first reply and reminds you to follow up until the person books, says no or asks you to stop. It works when the list is clean and the messages sound like you. With us, reply drafts for your five most common enquiries cost $249, and drafted replies to every web enquiry cost $1,999, once, including GST.

## Look at what happened to last month’s leads

Open last month’s enquiries, wherever they are: the inbox, the website, someone’s mobile. For each one, write down when it arrived, when you replied, and how many times you tried again.

Many small businesses find the same thing. The first reply was slow, and the second one never went.

## A follow-up plan you can copy

| When | What goes out | Who sends it |
|---|---|---|
| Straight away | “Got it, thanks. Here’s what happens next.” | Automatic, once you’re happy with the wording |
| Same day | An answer to what they asked, with a time to talk | Drafted for you to approve |
| Day 2 or 3 | One short question: “Did you get a chance to look?” | Drafted for you to approve |
| About a week later | Something useful: a photo, a price range, an example | You choose, it drafts |
| About two weeks later | “I’ll close this off unless you’d like to go ahead.” | Drafted for you to approve |

Then stop. The timing is a starting point, not a rule. A burst pipe needs an answer now, and a kitchen renovation can take months.

## The one rule that matters

**When they reply, everything stops.** An email, a text or a phone call should all pause the plan. Nothing looks worse than “Just checking in!” two hours after you spoke to them.

Test this before you go live. Reply to your own follow-up and see what happens.

## Clean the list first

Automation copies whatever mess it finds. Spend an afternoon on this:

1. **Merge double-ups.** Match on email and mobile. Remember that 0412 and +61 412 are the same person.
2. **Cut the stages to five or six.** New, talking, quoted, won, lost. Write one line on what each means.
3. **Record why you lost.** Too dear, too slow, went quiet. In three months it’s the most useful thing in there.
4. **Mark who said stop.** They stay out of everything.

## Following up without spamming

Answering someone’s question is one thing. Adding them to your newsletter is another. The ACMA’s guide on how to [avoid sending spam](https://www.acma.gov.au/avoid-sending-spam) says marketing messages need consent, must say who sent them and must let people unsubscribe. Regular newsletters are a separate job, which we cover under [email marketing](/services/email-marketing).

This is general information, not legal advice.

## An example: a quote request at 8:12pm

A homeowner fills in your form. At 8:13pm they get a message saying you’ve got it, with a link to pick a time tomorrow. They choose 9:30am. When you start at 8:30, the call is in your calendar with their suburb and what they want.

This is how it can run once you’ve let the first message go out by itself. It’s an example, not a client’s result.

## What it costs with us

- **$249** gets you reply drafts for your five most common enquiries.
- **$1,999** connects one inbox or form, drafts each reply, and adds two follow-ups and times from your calendar.
- **$10,000** joins forms, email, phone and social, with your CRM set up or cleaned up.

You pay once, including GST. CRM, SMS and AI usage are paid to those providers. See [all prices](/pricing).

## When to skip it

- You get a few enquiries a week and answer them all the same day
- Your team won’t open the CRM. Fix that first, or it’s one more inbox to ignore.

## Frequently asked questions

### Which CRM should a small business use?
The one your team will open. HubSpot, Pipedrive and Zoho can all do the basics, and so can some job management tools. Changing software rarely fixes slow replies.

### How many times should we follow up?
Three or four is plenty for most enquiries. Stop sooner if they say no, and straight away if they ask you to.

### Will our emails go to spam?
They’re less likely to if they’re short, expected and sent from your own domain with SPF, DKIM and DMARC records set up. Ask whoever looks after your email to check.

### Can it send quotes?
It can prepare one from your price list. A person should check it before it goes.
`),
};
