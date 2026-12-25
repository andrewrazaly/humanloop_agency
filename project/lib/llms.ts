import { livePosts } from "./posts";
import { site } from "./site";

/** The summary AI tools read, at /llms.txt. A new page needs a line here. Articles add themselves. */
export const llms = () => `# Humanloop

> Humanloop Australia Pty Ltd is a Brisbane AI and automation agency. It builds AI agents that do the repetitive part of a job, and a person approves the work before anything important happens. Positioning: "The agent does the work. You sign it off." Humanloop Australia Pty Ltd is independent and not affiliated with humanloop.com.

Humanloop is based at 111 Eagle Street, Brisbane, Queensland, Australia. It serves businesses in Brisbane and across Australia. The site language is English (Australia).

Founder and lead: Andrew Razaly.
Legal name: Humanloop Australia Pty Ltd.
ABN: 59 323 806 467.
Email: hello@humanloop.com.au.
Phone: +61 416 985 899.

Pricing is public and the same across services. All three prices are one-off, in Australian dollars, including GST. Software, ad spend, AI usage and call charges are paid to those providers and are not included.

- Try it: $249. One small piece, done properly, so you can see if it is useful.
- Set it up: $1,999. One job working in the business, tested and handed over.
- Build it out: $10,000. The whole job, connected to the client's systems, with the team trained.

The examples on the site are worked examples with made-up details, not client results.

## Core pages

- [Home](https://www.humanloop.com.au): AI and automation agency in Brisbane.
- [Services](https://www.humanloop.com.au/services): All 32 AI services.
- [Pricing](https://www.humanloop.com.au/pricing): $249, $1,999 or $10,000 AUD including GST.
- [How it works](https://www.humanloop.com.au/how-it-works): How a job is mapped, built, run beside the team, and signed off.
- [Examples](https://www.humanloop.com.au/examples): Five example runs, step by step.
- [About](https://www.humanloop.com.au/about): Brisbane AI and automation agency led by Andrew Razaly.
- [Andrew Razaly](https://www.humanloop.com.au/authors/andrew-razaly): Founder of Humanloop, and author of its articles.
- [Contact](https://www.humanloop.com.au/contact): Book a call.
- [Industries](https://www.humanloop.com.au/industries): Law firms and online stores.
- [Research](https://www.humanloop.com.au/research): Published results on AI and money, with the limits of each study.
- [Articles](https://www.humanloop.com.au/blog): Notes on working with agents.

## Get found

- [AI search ads](https://www.humanloop.com.au/services/ai-search-ads): Google Ads checked every day. The client approves every budget change and every new ad.
- [SEO content](https://www.humanloop.com.au/services/content-generation): Articles researched and drafted for a human editor to check, edit and publish.
- [AI search visibility (GEO)](https://www.humanloop.com.au/services/ai-search-visibility): What ChatGPT, Gemini and Google's AI answers say about a business, and what to fix.
- [Paid social ads](https://www.humanloop.com.au/services/paid-social-ads): Facebook, Instagram and TikTok ads, tested and approved by the client.
- [Social media content](https://www.humanloop.com.au/services/social-media-content): Posts drafted from the week's real work, approved by the team.
- [Email marketing](https://www.humanloop.com.au/services/email-marketing): Newsletters, cart reminders and win-back emails, approved before sending.

## Make things

- [AI UGC product video ads](https://www.humanloop.com.au/services/ai-ugc-video-ads): Creator-style product videos made with Higgsfield and other AI tools from product photos.
- [AI video production](https://www.humanloop.com.au/services/ai-video-production): Explainers, brand films and training videos made with AI and directed by people.
- [AI product photography and listings](https://www.humanloop.com.au/services/ai-product-photography): Product images, titles and descriptions loaded as drafts.
- [Web design](https://www.humanloop.com.au/services/web-design): Websites and landing pages for Australian businesses, built in Brisbane. From $249.
- [App development](https://www.humanloop.com.au/services/app-development): Customer portals, dashboards and internal tools with automation wired in.

## Answer and sell

- [AI voice receptionist](https://www.humanloop.com.au/services/ai-voice-receptionist): Answers calls, books jobs into the calendar and passes urgent callers to a person.
- [Lead management](https://www.humanloop.com.au/services/lead-management): Enquiries read, replied to, followed up and booked. The client approves what is sent.
- [AI chatbots](https://www.humanloop.com.au/services/ai-chatbots): Website and WhatsApp chat that answers from approved information and hands over to a person.
- [AI customer support](https://www.humanloop.com.au/services/ai-customer-support): Tickets sorted and replies drafted in the existing helpdesk. The team decides refunds and complaints.
- [AI outbound calls](https://www.humanloop.com.au/services/ai-outbound-calls): Confirmations, reminders and call-backs, built around Australian calling rules.
- [AI sales outreach](https://www.humanloop.com.au/services/ai-sales-outreach): B2B prospect research and drafted messages. Every message is approved before it goes.
- [Database reactivation](https://www.humanloop.com.au/services/database-reactivation): Old quotes and past customers revisited, with approval before messages go.
- [Review management](https://www.humanloop.com.au/services/review-management): Google review requests, monitoring and drafted replies.

## Run the office

- [Invoice and receipt processing](https://www.humanloop.com.au/services/invoice-processing): Bills and receipts read and coded for Xero. The bookkeeper approves.
- [Workflow and CRM automation](https://www.humanloop.com.au/services/workflow-automation): Existing tools connected so jobs, invoices, folders and CRM records update themselves.
- [Document processing](https://www.humanloop.com.au/services/document-processing): Contracts, forms and scans read, with missing details flagged.
- [AI knowledge base](https://www.humanloop.com.au/services/ai-knowledge-base): Search over company policies, manuals and past jobs, with the source shown.
- [AI reporting](https://www.humanloop.com.au/services/ai-reporting): Sales, ads, jobs and cash figures checked and explained.
- [AI executive assistant](https://www.humanloop.com.au/services/ai-executive-assistant): Inbox sorting, drafted replies, meeting briefs and tasks. Nothing is sent until approved.
- [AI recruitment admin](https://www.humanloop.com.au/services/ai-recruitment): Applications checked against must-haves, interviews booked, replies drafted. People make hiring decisions.
- [Tender and proposal writing](https://www.humanloop.com.au/services/tender-writing): Tender requirements listed and sections drafted from past answers.

## Agents and advice

- [Custom AI agents](https://www.humanloop.com.au/services/ai-agents): Agents built around one job, connected to existing tools, with approval points marked.
- [AI consulting and audits](https://www.humanloop.com.au/services/ai-consulting): Which jobs are worth automating, what they cost, and which to leave alone.
- [AI training](https://www.humanloop.com.au/services/ai-training): Practical AI training for staff, in Brisbane and online, using the team's own tasks.
- [Managed AI](https://www.humanloop.com.au/services/managed-ai): Monitoring and maintenance for AI agents, including agents someone else built.
- [Competitor and market research](https://www.humanloop.com.au/services/competitor-research): Weekly checks of competitors' prices, offers, ads and reviews, with a source for each claim.

## Industries

- [AI automation for law firms](https://www.humanloop.com.au/industries/law-firms): Enquiry intake, follow-up, articles and Google Ads. A lawyer approves everything that goes out.
- [AI automation for online stores](https://www.humanloop.com.au/industries/online-stores): Ecommerce support, ads, product listings and competitor tracking.

## Guides and articles

${livePosts()
  .map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.summary}`)
  .join("\n")}

## Contact and booking

- [Book a call](https://www.humanloop.com.au/contact)
- Email: hello@humanloop.com.au
- Phone: +61 416 985 899

## Optional

- [Privacy Policy](https://www.humanloop.com.au/privacy)
- [Terms of Service](https://www.humanloop.com.au/terms)
- [Cookie Policy](https://www.humanloop.com.au/cookies)
- [GDPR Compliance](https://www.humanloop.com.au/gdpr)
`;
