import type { Metadata } from "next";
import { site } from "./site";

type Seo = {
  /** The whole title, as it shows in Google. Aim for 50 to 60 characters. */
  title: string;
  /** 140 to 155 characters. */
  description: string;
  /** The plain name of the thing, shown under the headline and part of the page's H1. */
  keyline?: string;
  type?: "article";
};

/**
 * Titles and descriptions for every page, from the SEO plan of 25 December 2026.
 * One search topic belongs to one page, so check nothing else here already targets it.
 */
const seo: Record<string, Seo> = {
  "/": {
    title: "AI & Automation Agency in Brisbane, Australia | Humanloop",
    description:
      "Brisbane AI and automation agency. AI video, websites, voice receptionists, ads and custom agents for Australian businesses. Your team signs off the work.",
  },
  "/about": {
    title: "About Humanloop, a Brisbane AI & Automation Agency",
    description:
      "Humanloop is a Brisbane AI and automation agency led by Andrew Razaly. We build agents that do the repetitive part of a job, then stop and ask.",
  },
  "/authors/andrew-razaly": {
    title: "Andrew Razaly, Founder of Humanloop in Brisbane",
    description:
      "Andrew Razaly founded Humanloop, a Brisbane AI and automation agency. Read the articles on AI receptionists, agents, costs and keeping a person in charge.",
  },
  "/blog": {
    title: "Articles on AI for Australian Business | Humanloop",
    description:
      "What AI receptionists cost, what the rules say about AI people in ads, and where a person should sign off. Notes on working with agents, from Brisbane.",
  },
  "/blog/ai-agent-collaboration-multi-agent-orchestration": {
    title: "One Agent or Several? Multi-Agent Systems Guide | Humanloop",
    description:
      "Splitting a job between agents can make it more reliable, or just harder to fix. A short guide to telling which, and when one agent is enough.",
    type: "article",
  },
  "/blog/ai-receptionist-cost-australia": {
    title: "What does an AI receptionist cost in Australia? | Humanloop",
    description:
      "Published prices run from about $50 to $500 a month. Here’s what moves the number, and when a person is still cheaper. Sources listed, December 2026.",
    type: "article",
  },
  "/blog/ai-ugc-ads-australia-rules": {
    title: "Can You Use AI People in Ads? Australian Rules | Humanloop",
    description:
      "Yes, until one of them pretends to be a customer. How to use AI presenters without making a fake testimonial. A plain guide to AI UGC ads in Australia.",
    type: "article",
  },
  "/blog/building-ethical-ai-responsible-automation-framework": {
    title: "Where to Put the Person: Human-in-the-Loop AI | Humanloop",
    description:
      "You don't need to approve everything an AI agent does. There are five places where you do. A short guide to where a person should stop an agent.",
    type: "article",
  },
  "/blog/project-buffet-ai-agents-autonomous-trading": {
    title: "Project Buffet: Can AI Agents Make Money Alone? | Humanloop",
    description:
      "The question is easy to ask and hard to test fairly. Here’s how we’d set up the experiment, and what would count as an answer. From Humanloop.",
    type: "article",
  },
  "/blog/ai-receptionist-for-tradies": {
    title: "AI Receptionist for Tradies: Missed Calls & After Hours",
    description:
      "On the tools and missing calls? See how an AI receptionist answers, sorts urgent jobs and books work for Australian tradies, plus when to skip it.",
    type: "article",
  },
  "/blog/ai-answering-service-vs-ai-receptionist": {
    title: "AI Answering Service vs AI Receptionist vs Virtual (AU)",
    description:
      "Comparing an AI answering service, an AI receptionist, and a human virtual receptionist in Australia: features, pricing models, and which fits your calls.",
    type: "article",
  },
  "/blog/after-hours-answering-service-australia": {
    title: "After Hours Answering Service Australia: AI vs On-Call",
    description:
      "Stop losing 5pm to 8am and weekend calls. Compare an AI, a call centre and your own mobile for after-hours answering, and decide who gets woken up.",
    type: "article",
  },
  "/blog/ai-for-accountants-australia": {
    title: "AI for Accountants in Australia: Practical Workflows",
    description:
      "How Australian accounting firms use AI to chase BAS records, read documents and draft emails, with a person signing off and client privacy in mind.",
    type: "article",
  },
  "/blog/ai-chatbot-for-small-business-australia": {
    title: "AI Chatbot for Small Business Australia: What Works",
    description:
      "Most website chatbots annoy visitors. See how small businesses in Australia build AI chatbots that answer accurately, take bookings and hand over well.",
    type: "article",
  },
  "/blog/human-in-the-loop-ai-for-business": {
    title: "Human-in-the-Loop AI for Business: Safe Approval Gates",
    description:
      "Why ‘set and forget’ AI goes wrong in real businesses, and how human-in-the-loop AI lets agents do the prep while your team keeps the final say.",
    type: "article",
  },
  "/blog/ai-receptionist-for-dental-clinics": {
    title: "AI Receptionist for Dental Clinics: Bookings & Privacy",
    description:
      "How an AI receptionist books dental appointments, handles urgent calls and protects patient privacy, with honest costs and when to skip it.",
    type: "article",
  },
  "/blog/ai-receptionist-for-veterinary-clinics": {
    title: "AI Receptionist for Vet Clinics: Sick Pets & Bookings",
    description:
      "How an AI receptionist handles vet clinic calls, sorts sick pets from routine bookings and passes emergencies to a vet, with costs and when to skip it.",
    type: "article",
  },
  "/blog/ai-receptionist-for-mechanic-workshops": {
    title: "AI Receptionist for Mechanic Workshops: Bookings & Quotes",
    description:
      "How an AI receptionist books services, takes quote details and handles ‘is my car ready?’ calls for Australian mechanic workshops, with costs and limits.",
    type: "article",
  },
  "/blog/ai-phone-answering-for-restaurants": {
    title: "AI Phone Answering for Restaurants: Bookings & Allergies",
    description:
      "How an AI phone assistant takes restaurant bookings, handles large groups and passes allergy questions to staff, with costs, checks and when to skip it.",
    type: "article",
  },
  "/blog/ai-receptionist-for-hair-and-beauty-salons": {
    title: "AI Receptionist for Hair & Beauty Salons: Bookings",
    description:
      "How an AI receptionist books salon appointments, handles changes and answers price questions while you work, with costs, checks and when to skip it.",
    type: "article",
  },
  "/blog/appointment-booking-automation-allied-health": {
    title: "Appointment Booking Automation for Allied Health Clinics",
    description:
      "Which booking, reminder, cancellation and recall tasks a physio or allied health clinic can automate, with privacy checks, costs and when to skip it.",
    type: "article",
  },
  "/blog/whatsapp-and-messenger-ai-for-australian-businesses": {
    title: "WhatsApp & Messenger AI for Australian Businesses",
    description:
      "What an AI assistant can answer on WhatsApp and Messenger for Australian businesses, with consent rules, costs, checks and when to skip it.",
    type: "article",
  },
  "/blog/accc-consumer-law-and-ai-customer-service": {
    title: "ACCC Consumer Law & AI Customer Service: Rules for SMEs",
    description:
      "What Australian Consumer Law means for AI chatbots and phone assistants: prices, refunds, claims and disclosure, with checks before you switch one on.",
    type: "article",
  },
  "/blog/servicem8-simpro-tradify-automation-guide": {
    title: "ServiceM8, simPRO & Tradify Automation Guide (AU)",
    description:
      "What Australian trade businesses can automate around ServiceM8, simPRO and Tradify, from enquiry to invoice, with costs, checks and when to skip it.",
    type: "article",
  },
  "/blog/supplier-bill-automation-for-xero": {
    title: "Supplier Bill Automation for Xero: Drafts & Checks",
    description:
      "How Australian businesses can have supplier bills read and drafted in Xero for approval, with GST checks, fake invoice warnings, costs and limits.",
    type: "article",
  },
  "/blog/ai-appointment-reminder-calls-australia": {
    title: "AI Appointment Reminder Calls Australia: No-Shows & Rules",
    description:
      "How AI appointment reminder and confirmation calls work for Australian businesses, with consent and telemarketing rules, costs and when to skip them.",
    type: "article",
  },
  "/blog/ai-replies-to-google-reviews-australia": {
    title: "AI Replies to Google Reviews Australia: Drafts & Rules",
    description:
      "How Australian businesses can use AI to draft replies to Google reviews for approval, with ACCC review rules, costs, checks and when to skip it.",
    type: "article",
  },
  "/blog/ai-automation-readiness-checklist-small-business": {
    title: "AI Automation Readiness Checklist for Australian SMEs",
    description:
      "A practical checklist to see if your Australian small business is ready for AI automation, with a simple scoring table, costs and when to wait.",
    type: "article",
  },
  "/blog/testing-an-ai-receptionist-on-australian-accents": {
    title: "Testing an AI Receptionist on Australian Accents & Noise",
    description:
      "How to test an AI phone receptionist on Australian accents, background noise, interruptions and response delays, with a test table, costs and checks.",
    type: "article",
  },
  "/blog/ai-emergency-call-escalation-rules": {
    title: "AI Emergency Call Escalation Rules for Australian Businesses",
    description:
      "How to set emergency escalation rules for an AI phone system: what counts as urgent, who gets called, what callers are told, and how to test it.",
    type: "article",
  },
  "/blog/ai-for-mortgage-brokers-australia": {
    title: "AI for Mortgage Brokers Australia: Replies & Documents",
    description:
      "How Australian mortgage brokers can use AI to reply to enquiries, chase documents and prepare files, while keeping credit advice with the broker.",
    type: "article",
  },
  "/blog/ai-admin-automation-for-ndis-providers": {
    title: "AI Admin Automation for NDIS Providers: Where It Helps",
    description:
      "How NDIS providers can use AI for enquiry replies, service agreement drafts and admin, with privacy and Code of Conduct checks, costs and limits.",
    type: "article",
  },
  "/blog/ai-receptionist-for-gyms-and-fitness-studios": {
    title: "AI Receptionist for Gyms & Fitness Studios (Australia)",
    description:
      "How an AI receptionist handles gym and studio calls about trials, classes and memberships, with privacy and consumer checks, costs and when to skip it.",
    type: "article",
  },
  "/blog/missed-call-text-back-for-small-business": {
    title: "Missed Call Text Back for Small Business (Australia)",
    description:
      "How missed call text back works for Australian small businesses, when it beats voicemail, the spam rules for texts, and when an AI receptionist is better.",
    type: "article",
  },
  "/blog/ai-document-processing-for-small-business": {
    title: "AI Document Processing for Small Business (Australia)",
    description:
      "How Australian small businesses can use AI to read orders, forms and PDFs into their systems, with accuracy checks, privacy, costs and when to skip it.",
    type: "article",
  },
  "/blog/ai-for-medical-practices-australia": {
    title: "AI for Medical Practices in Australia: Phones & Recalls",
    description:
      "What AI can handle in an Australian GP practice, from bookings to recalls, where the clinical line sits, and the privacy rules for health information.",
    type: "article",
  },
  "/blog/ai-outbound-calls-and-sales-outreach-australia": {
    title: "AI Outbound Calls & Sales Outreach Australia: Rules",
    description:
      "How AI outbound calls and sales outreach work for Australian businesses, which calls are low risk, and what the Do Not Call Register and Spam Act require.",
    type: "article",
  },
  "/blog/ai-executive-assistant-for-founders": {
    title: "AI Executive Assistant for Founders: Inbox & Calendar",
    description:
      "What an AI executive assistant can do for a founder or business owner, from sorting the inbox to preparing the day, with honest costs and limits.",
    type: "article",
  },
  "/blog/ai-seo-content-writing-australia": {
    title: "SEO Content Writing with AI in Australia: Editor’s Guide",
    description:
      "How Australian businesses can use AI for SEO content writing, what Google says about AI-assisted content, and why a human editor decides what gets published.",
    type: "article",
  },
  "/blog/custom-ai-agents-vs-off-the-shelf-tools": {
    title: "Custom AI Agents vs Off-the-Shelf Tools: How to Choose",
    description:
      "Custom AI agents or off-the-shelf AI tools? How Australian small businesses can compare fit, cost, control and upkeep, and when each option makes sense.",
    type: "article",
  },
  "/blog/ai-customer-support-automation-australia": {
    title: "AI Customer Support Automation Australia: Triage & Drafts",
    description:
      "How AI customer support automation sorts tickets, drafts replies and escalates hard cases for Australian businesses, with costs and consumer law limits.",
    type: "article",
  },
  "/blog/app-development-with-ai-brisbane": {
    title: "App Development in Brisbane: Small Internal Tools & AI",
    description:
      "When a Brisbane business should build a small app or internal tool, what AI features are worth adding, and how to scope and price the work before you commit.",
    type: "article",
  },
  "/blog/ai-automation-consultant-brisbane": {
    title: "AI Automation Consultant Brisbane: SME Buyer’s Guide",
    description:
      "How Brisbane small businesses can choose an AI automation consultant, what an audit should deliver, which questions to ask, and when you don’t need one.",
    type: "article",
  },
  "/blog/lead-generation-automation-for-australian-smes": {
    title: "Lead Generation Automation for Australian SMEs",
    description:
      "How lead generation automation captures, qualifies and follows up enquiries for Australian small businesses, with consent rules, honest costs and limits.",
    type: "article",
  },
  "/blog/ai-search-visibility-and-llm-seo-australia": {
    title: "AI Search Visibility & LLM SEO Australia: Site Checklist",
    description:
      "A practical AI search visibility and LLM SEO checklist for Australian websites: indexing, clear answers, accurate business details, sources and tracking.",
    type: "article",
  },
  "/blog/ai-for-solar-and-roofing-companies-australia": {
    title: "AI for Solar & Roofing Companies Australia: Quotes",
    description:
      "How solar and roofing companies in Australia can use AI to reply to enquiries quickly, collect quote details, follow up and stay within consumer law.",
    type: "article",
  },
  "/blog/ai-for-plumbers-and-electricians-emergency-dispatch": {
    title: "AI for Plumbers & Electricians: 24/7 Emergency Dispatch",
    description:
      "How plumbers and electricians can use AI to answer 24/7 emergency calls, triage jobs safely, dispatch the on-call tradie and keep a record of every call.",
    type: "article",
  },
  "/blog/ai-for-insurance-brokers-australia": {
    title: "AI for Insurance Brokers Australia: Admin & Renewals",
    description:
      "How Australian insurance brokers can use AI for admin, document chasing and renewal follow-up, while keeping advice and client data under human control.",
    type: "article",
  },
  "/blog/ai-for-property-management-maintenance-requests": {
    title: "AI for Property Management Maintenance Requests (QLD)",
    description:
      "How Queensland property managers can use AI to log, triage and follow up maintenance requests, including emergency repairs under RTA rules.",
    type: "article",
  },
  "/blog/ai-for-construction-and-builders-quoting-admin": {
    title: "AI for Builders: Quotes, Variations & Subbie Follow-Up",
    description:
      "How builders and construction businesses can use AI for quote admin, variation paperwork and subcontractor follow-up, with Queensland rules on variations.",
    type: "article",
  },
  "/blog/ai-phone-systems-for-chiropractors-and-optometrists": {
    title: "AI Phone Systems for Chiropractors & Optometrists",
    description:
      "How chiropractors and optometrists can use an AI phone system to triage calls, book appointments and run patient recalls, with privacy rules and honest costs.",
    type: "article",
  },
  "/blog/hubspot-and-pipedrive-ai-automation-australia": {
    title: "HubSpot & Pipedrive AI Automation Australia: Guide",
    description:
      "How Australian businesses can use AI automation with HubSpot and Pipedrive to log enquiries, update deals and draft follow-ups, with costs and data checks.",
    type: "article",
  },
  "/blog/how-to-measure-roi-on-ai-automation": {
    title: "How to Measure ROI on AI Automation: SME Payback Model",
    description:
      "How Australian small businesses can measure ROI on AI automation: baseline the task, count all costs, calculate payback and check results after launch.",
    type: "article",
  },
  "/blog/call-recording-and-ai-disclosure-laws-australia": {
    title: "Call Recording & AI Disclosure Laws Australia: QLD, NSW, VIC",
    description:
      "How call recording rules differ between Queensland, NSW and Victoria, what to tell callers when an AI answers, and how privacy rules apply to recordings.",
    type: "article",
  },
  "/blog/ai-for-b2b-wholesalers-and-distributors-order-intake": {
    title: "AI Order Intake for B2B Wholesalers & Distributors",
    description:
      "How wholesalers and distributors can use AI to read orders from phone, email and PDF, check products and prices, and draft orders for approval.",
    type: "article",
  },
  "/blog/ai-for-real-estate-agents-australia": {
    title: "AI for Real Estate Agents Australia: Leads & Follow-Up",
    description:
      "How Australian agencies can use AI to answer portal enquiries, follow up open homes and sort maintenance, with the consent rules and what stays human.",
    type: "article",
  },
  "/blog/ai-for-law-firms-australia": {
    title: "AI for Law Firms in Australia: Low-Risk Jobs to Start With",
    description:
      "Which jobs Australian law firms can safely give AI, from intake to chronologies, what to never hand over, and how to protect client confidentiality.",
    type: "article",
  },
  "/blog/ai-for-ecommerce-australia": {
    title: "AI for Ecommerce in Australia: Four Jobs Worth Automating",
    description:
      "Where AI helps Australian online stores: order questions, product photos, listings and reviews, with consumer law limits and when to skip it.",
    type: "article",
  },
  "/blog/ai-workflow-automation-small-business": {
    title: "AI Workflow Automation for Small Business: Pick Your First",
    description:
      "How Australian small businesses can choose their first AI workflow automation, work out the payback, and avoid set-ups that break without telling you.",
    type: "article",
  },
  "/blog/crm-automation-lead-follow-up-guide": {
    title: "CRM Automation: A Lead Follow-Up Plan for Small Business",
    description:
      "A simple CRM automation plan for Australian small businesses: what to send and when, when to stop, how to clean your data, and the Spam Act rules.",
    type: "article",
  },
  "/blog/database-reactivation-guide-australia": {
    title: "Database Reactivation in Australia: Who You Can Contact",
    description:
      "How to contact old leads and past customers in Australia without breaking spam rules: who to message, what to say, and a simple sum to try first.",
    type: "article",
  },
  "/blog/ai-automation-cost-australia": {
    title: "AI Automation Cost in Australia: What You’ll Really Pay",
    description:
      "What AI automation costs in Australia: our fixed prices, what pushes a quote up or down, the running costs people forget, and how to check payback.",
    type: "article",
  },
  "/blog/generative-engine-optimisation-australia": {
    title: "Generative Engine Optimisation (GEO): Real vs Hype",
    description:
      "What generative engine optimisation means, what Google says you don’t need, how GEO compares with SEO, and the questions to ask before you pay for it.",
    type: "article",
  },
  "/blog/ai-governance-privacy-act-australia": {
    title: "AI Governance in Australia: One-Page Policy & Privacy Act",
    description:
      "A plain AI governance guide for Australian small businesses: a one-page staff policy to copy, Privacy Act basics and the December 2026 change.",
    type: "article",
  },
  "/blog/ai-knowledge-base-for-teams": {
    title: "AI Knowledge Base for Teams: Answers That Show Their Source",
    description:
      "How an AI knowledge base answers staff questions from your own documents, the tidy-up to do first, how to test it, and when a shared folder is enough.",
    type: "article",
  },
  "/blog/ai-recruitment-screening-australia": {
    title: "AI Recruitment Screening in Australia: Fair, With a Person",
    description:
      "How Australian employers can use AI to check applications against must-haves and book interviews, with fairness rules and a person deciding on everyone.",
    type: "article",
  },
  "/blog/ai-tender-writing-australia": {
    title: "AI Tender Writing in Australia: Faster Bids, Real Evidence",
    description:
      "How Australian businesses can use AI to read a tender, list every requirement and draft from past bids, without invented claims or missed deadlines.",
    type: "article",
  },
  "/blog/ai-training-for-teams-brisbane": {
    title: "AI Training for Teams in Brisbane: What to Ask For",
    description:
      "What useful AI training for a Brisbane team looks like: practice on your own work, clear privacy rules, and a simple plan for the month after.",
    type: "article",
  },
  "/blog/how-to-choose-an-ai-agency-australia": {
    title: "How to Choose an AI Agency in Australia: 8 Warning Signs",
    description:
      "Eight warning signs when hiring an AI agency in Australia, ten questions to ask before you sign, and how to compare a fixed price with a monthly fee.",
    type: "article",
  },
  "/contact": {
    title: "Contact Humanloop: Book a Call | Brisbane AI Agency",
    description:
      "Book a call with Humanloop in Brisbane. Tell us about one job you’d like off your plate. Call +61 416 985 899 or email hello@humanloop.com.au.",
  },
  "/cookies": {
    title: "Cookie Policy | Humanloop, Brisbane AI & Automation",
    description:
      "Cookie Policy for Humanloop Australia Pty Ltd. How cookies and similar technologies are used on www.humanloop.com.au, and the choices available to you.",
  },
  "/examples": {
    title: "AI Agent Examples: Step-by-Step Workflows | Humanloop",
    description:
      "Five example runs, step by step, showing where the agent works and where a person signs off. Worked examples with made-up details, not client results.",
  },
  "/gdpr": {
    title: "GDPR Compliance | Humanloop AI & Automation Agency",
    description:
      "GDPR Compliance for Humanloop Australia Pty Ltd. How we handle personal data for visitors and clients, alongside our Australian privacy obligations.",
  },
  // For ads only, and hidden from Google. See app/get/ai-receptionist/page.tsx.
  "/get/ai-receptionist": {
    title: "AI Receptionist for Your Business Phone | Humanloop",
    description:
      "An AI receptionist answers your phone after hours, books the job and puts urgent callers through to a person. Try a demo for $249, once, including GST.",
  },
  "/how-it-works": {
    title: "How It Works: From One Job to a Working Agent | Humanloop",
    description:
      "How we map a job, build an agent for it, run it beside your team and let you decide what it can do alone. The agent does the work. You sign it off.",
    keyline: "How it works, from one job to a working agent",
  },
  "/industries": {
    title: "Industries We Serve: Law Firms & Online Stores | Humanloop",
    description:
      "AI automation for Australian law firms and online stores, with a person approving the work. We start with one job, mapped properly, from Brisbane.",
    keyline: "Industries we automate: law firms and online stores",
  },
  "/industries/law-firms": {
    title: "AI Automation for Law Firms in Australia | Humanloop",
    description:
      "AI agents that handle enquiry intake, follow-up, articles and Google Ads for Australian law firms. A lawyer approves everything that goes out.",
    keyline: "AI automation for law firms",
  },
  "/industries/online-stores": {
    title: "AI Automation for Online Stores & Ecommerce | Humanloop",
    description:
      "AI agents for ecommerce support, ads, product listings and competitor tracking. Your team approves refunds, budgets and creative. From Brisbane.",
    keyline: "AI automation for online stores",
  },
  "/pricing": {
    title: "Humanloop Pricing: $249, $1,999 or $10,000 | Humanloop",
    description:
      "Every AI service comes in three one-off sizes: $249 to try it, $1,999 to set it up and $10,000 to build it out, including GST. See what each one gets.",
  },
  "/privacy": {
    title: "Privacy Policy for Humanloop Australia | Humanloop",
    description:
      "How Humanloop Australia Pty Ltd collects, uses, discloses and safeguards personal information when you visit the website or use our AI automation services.",
  },
  "/research": {
    title: "Which AI Model Makes the Most Money? | Humanloop Research",
    description:
      "What happened when AI models were given money and a goal: published results, what they prove, and the tests Humanloop plans to run. Limits included.",
  },
  "/services": {
    title: "All 32 AI Services for Australian Business | Humanloop",
    description:
      "Every AI service we offer, from UGC video ads and web design to voice receptionists, workflow automation and custom agents. A person signs off the work.",
  },
  "/services/ai-agents": {
    title: "Custom AI Agents for Business, Built in Brisbane | Humanloop",
    description:
      "We build AI agents around one job in your business, connect them to your tools and mark the points where a person has to approve. Built in Brisbane.",
    keyline: "Custom AI agents, built around one job",
  },
  "/services/ai-chatbots": {
    title: "AI Chatbots for Business Websites and WhatsApp | Humanloop",
    description:
      "A chatbot that answers from your own approved information, books and quotes within your limits, and hands over to a person when it should. From $249.",
    keyline: "AI chatbots for websites and WhatsApp",
  },
  "/services/ai-consulting": {
    title: "AI Consulting & Automation Audits in Brisbane | Humanloop",
    description:
      "We find the jobs worth automating, cost them and put them in order, including the ones to leave alone. Privacy and risk review included. From $249.",
    keyline: "AI consulting and audits in Brisbane",
  },
  "/services/ai-customer-support": {
    title: "AI Customer Support That Drafts, You Decide | Humanloop",
    description:
      "An AI agent sorts support tickets, looks up orders and drafts replies in your existing helpdesk. Your team decides refunds and complaints. From $249.",
    keyline: "AI customer support that drafts replies",
  },
  "/services/ai-executive-assistant": {
    title: "AI Executive Assistant for Business Owners | Humanloop",
    description:
      "An AI agent that sorts your inbox, drafts replies, briefs you before meetings and turns notes into tasks. Nothing is sent until you approve it.",
    keyline: "AI executive assistant for business owners",
  },
  "/services/ai-knowledge-base": {
    title: "AI Knowledge Base for Your Company Documents | Humanloop",
    description:
      "One search box over your policies, manuals and past jobs. Answers in plain words, shows the source and respects who’s allowed to see what. From $249.",
    keyline: "AI knowledge base for your company documents",
  },
  "/services/ai-outbound-calls": {
    title: "AI Outbound Calls: Confirmations and Call-Backs | Humanloop",
    description:
      "An AI agent that rings new enquiries back in minutes, confirms bookings and fills gaps. Built around Australian calling rules, with your approval.",
    keyline: "AI outbound calls for confirmations and call-backs",
  },
  "/services/ai-product-photography": {
    title: "AI Product Photography and Listings for Stores | Humanloop",
    description:
      "Phone photos and a supplier sheet become product images, titles and descriptions, loaded as drafts. You check them against the real thing. From $249.",
    keyline: "AI product photography and product listings",
  },
  "/services/ai-recruitment": {
    title: "AI Recruitment Admin and Applicant Sorting | Humanloop",
    description:
      "An AI agent checks applications against your must-haves, books interviews and drafts a reply to everyone. People make every hiring decision.",
    keyline: "AI recruitment admin and applicant sorting",
  },
  "/services/ai-reporting": {
    title: "AI Reporting and Business Dashboards in Brisbane | Humanloop",
    description:
      "An AI agent pulls your sales, ads, jobs and cash figures, checks they agree and explains what changed in three sentences every Monday. Built in Brisbane.",
    keyline: "AI reporting and business dashboards",
  },
  "/services/ai-sales-outreach": {
    title: "AI Sales Outreach & B2B Prospecting, Australia | Humanloop",
    description:
      "An AI agent researches companies that fit, finds a reason to write and drafts each message. You approve every one before it goes. Built in Brisbane.",
    keyline: "AI sales outreach and B2B prospecting",
  },
  "/services/ai-search-ads": {
    title: "AI Search Ads & Google Ads Management, Brisbane | Humanloop",
    description:
      "An AI agent checks your Google Ads every day, finds wasted spend and drafts the fix. You approve every budget change and every new ad. From Brisbane.",
    keyline: "AI search ads management in Brisbane",
  },
  "/services/ai-search-visibility": {
    title: "AI Search Visibility (GEO) in Australia | Humanloop",
    description:
      "Find out what ChatGPT, Gemini and Google’s AI answers say about your business, fix what’s wrong and give them something worth quoting. From Brisbane.",
    keyline: "AI search visibility (GEO) in Australia",
  },
  "/services/ai-training": {
    title: "AI Training for Staff in Brisbane and Online | Humanloop",
    description:
      "Practical AI training using your team’s own tasks. How to get useful work out of it, how to catch its mistakes and what never to paste in. From $249.",
    keyline: "AI training for staff in Brisbane and online",
  },
  "/services/ai-ugc-video-ads": {
    title: "AI UGC Product Video Ads for Australia | Humanloop",
    description:
      "Creator-style product videos made with Higgsfield and other AI tools from your product photos. Many versions to test, every claim approved by you.",
    keyline: "AI UGC product video ads",
  },
  "/services/ai-video-production": {
    title: "AI Video Production in Brisbane for Business | Humanloop",
    description:
      "Explainers, brand films and training videos made with AI and directed by people. Storyboard first, your approval before the final cut. From Brisbane.",
    keyline: "AI video production in Brisbane",
  },
  "/services/ai-voice-receptionist": {
    title: "AI Receptionist Australia: AI Voice Answering | Humanloop",
    description:
      "An AI receptionist that answers every call, books jobs into your calendar and passes urgent callers to a person. Set up in Brisbane, tested on hard calls.",
    keyline: "AI receptionist for Australian businesses",
  },
  "/services/app-development": {
    title: "App Development with AI Built In, from Brisbane | Humanloop",
    description:
      "Customer portals, dashboards and internal tools with automation wired in. Designed and built in Brisbane. App development with AI built in, from $249.",
    keyline: "App development with AI built in",
  },
  "/services/competitor-research": {
    title: "AI Competitor and Market Research in Australia | Humanloop",
    description:
      "An AI agent checks your competitors’ prices, offers, ads and reviews every week and reports only what changed, with a source for every claim.",
    keyline: "AI competitor and market research",
  },
  "/services/content-generation": {
    title: "AI SEO Content Writing with a Human Editor | Humanloop",
    description:
      "An AI agent researches topics and drafts articles in your tone of voice, with sources. You check, edit and publish. For Australian businesses.",
    keyline: "AI SEO content with a human editor",
  },
  "/services/database-reactivation": {
    title: "Database Reactivation for Old Leads in Australia | Humanloop",
    description:
      "An AI agent reads old quotes and past customers, checks who you can contact and drafts a message that fits. You approve the first 50 before any go.",
    keyline: "Database reactivation for old leads",
  },
  "/services/document-processing": {
    title: "AI Document Processing and Data Extraction | Humanloop",
    description:
      "An AI agent reads contracts, forms and scans, pulls out the details and flags what’s missing, with a link to the exact page. You make the call.",
    keyline: "AI document processing and data extraction",
  },
  "/services/email-marketing": {
    title: "AI Email Marketing for Stores and Services | Humanloop",
    description:
      "An AI agent groups your list and drafts newsletters, cart reminders and win-back emails. You choose the offers and approve each one. Built in Brisbane.",
    keyline: "AI email marketing for stores and services",
  },
  "/services/invoice-processing": {
    title: "AI Bill and Receipt Processing for Xero | Humanloop",
    description:
      "An AI agent collects bills, reads and codes them, matches purchase orders and blocks changed bank details. Your bookkeeper approves. Built for Xero users.",
    keyline: "AI bill and receipt processing for Xero",
  },
  "/services/lead-management": {
    title: "AI Lead Management and Follow-Up for Enquiries | Humanloop",
    description:
      "An AI agent reads every enquiry, drafts the reply, follows up and books meetings. You approve what gets sent. Lead management for Australian businesses.",
    keyline: "AI lead management and follow-up",
  },
  "/services/managed-ai": {
    title: "AI Agent Monitoring and Maintenance in Australia | Humanloop",
    description:
      "We test your AI agents against known answers, watch the running costs and try new models on your work before you switch. For agents anyone built.",
    keyline: "AI agent monitoring and maintenance",
  },
  "/services/paid-social-ads": {
    title: "AI-Run Facebook, Instagram and TikTok Ads | Humanloop",
    description:
      "An AI agent watches your paid social ads daily, spots the tired ones and drafts the next test. You approve every ad and every budget change.",
    keyline: "AI-run Facebook, Instagram and TikTok ads",
  },
  "/services/review-management": {
    title: "Google Review Management with AI in Australia | Humanloop",
    description:
      "An AI agent asks every customer for a review, watches for new ones and drafts replies. Unhappy customers reach you first, with the job facts.",
    keyline: "Google review management with AI",
  },
  "/services/social-media-content": {
    title: "AI Social Media Content, Approved by You | Humanloop",
    description:
      "An AI agent turns your week’s photos, jobs and questions into social posts in your own voice. Your team approves the lot in one sitting. Built in Brisbane.",
    keyline: "AI social media content, approved by you",
  },
  "/services/tender-writing": {
    title: "AI Tender and Proposal Writing Help in Australia | Humanloop",
    description:
      "An AI agent lists every tender requirement, finds your best past answers and drafts each section. You set the price and check every claim. From $249.",
    keyline: "AI tender and proposal writing help",
  },
  "/services/web-design": {
    title: "Web Design in Brisbane, Built to Get Enquiries | Humanloop",
    description:
      "Websites and landing pages for Australian businesses. Fast, easy to find on Google and yours to keep. Web design in Brisbane, from $249 including GST.",
    keyline: "Web design in Brisbane, built to get enquiries",
  },
  "/services/workflow-automation": {
    title: "Workflow and CRM Automation in Brisbane | Humanloop",
    description:
      "We connect the tools you already use so jobs, invoices, folders and CRM records update themselves. Simple rules first, AI where it helps. From $249.",
    keyline: "Workflow and CRM automation in Brisbane",
  },
  "/terms": {
    title: "Terms of Service | Humanloop AI & Automation Agency",
    description:
      "Terms of Service for Humanloop Australia Pty Ltd, covering use of the website and our AI automation services. Read the terms before you book or buy.",
  },
};

export function getSeo(path: string) {
  const s = seo[path];
  if (!s) throw new Error(`No title and description for ${path}. Add it to lib/seo.ts`);
  return s;
}

export function pageMeta(path: string, dates?: { published?: string; updated: string }): Metadata {
  const { title, description, type } = getSeo(path);
  const image = { url: "/og.png", width: 1200, height: 630, alt: "Humanloop. The agent does the work. You sign it off." };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path === "/" ? site.url : `${site.url}${path}`,
      siteName: site.name,
      locale: "en_AU",
      images: [image],
      ...(type ? { type, publishedTime: dates?.published, modifiedTime: dates?.updated } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
