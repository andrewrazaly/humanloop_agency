import { run, type Service } from "./types";

export const found: Service[] = [
  {
    slug: "ai-search-visibility",
    group: "found",
    name: "AI search visibility",
    note: "Show up in ChatGPT and Google’s AI answers",
    formLabel: "AI search visibility",
    headline: "Be the answer, not the tenth link.",
    intro:
      "People now ask ChatGPT, Gemini, Perplexity and Google’s AI answers who to call. We check what those tools say about you, fix what’s wrong or missing, and give them something worth quoting.",
    agent: "Asks the AI tools your customers’ questions every week. Records who gets named and which pages get quoted.",
    you: "The facts about your business, and every page before it changes.",
    agentJobs: [
      "Runs a fixed list of customer questions through the main AI tools",
      "Records whether you’re named, what’s said and who’s named instead",
      "Traces answers back to the pages they quote",
      "Drafts fixes: clearer facts, missing pages, out-of-date listings",
    ],
    yourJobs: ["Choose the questions that matter", "Confirm prices, areas and claims", "Approve each page change"],
    included: [
      { title: "A starting report", body: "What each tool says about you today, right or wrong, with the quotes." },
      { title: "Technical check", body: "Whether search engines and AI crawlers can reach and read your pages." },
      { title: "Pages worth quoting", body: "Straight answers, real prices and first-hand detail, on pages built around one question." },
      { title: "Listings tidy-up", body: "The same name, address, hours and services everywhere you’re listed." },
    ],
    worksWith: "ChatGPT, Gemini, Perplexity, Claude, Google AI Overviews and AI Mode, and Google Search Console.",
    run: run("Who does an AI recommend in Brisbane?", "A weekly check for a plumbing business, and one wrong fact put right.", [
      "07:00 Asks 30 customer questions across four AI tools",
      "07:12 Business is named in 6. A competitor is named in 14",
      "07:14 Finds one tool saying “no weekend callouts”. That’s wrong",
      "07:15 Traces it to an old directory listing",
      "*09:30 Owner confirms weekend hours and approves the correction",
      "09:31 Updates the listing and drafts a page on weekend callouts",
    ]),
    faqs: [
      {
        q: "Is this different from SEO?",
        a: "Mostly not. Google says the way to appear in its AI features is ordinary good SEO, with no special files or markup. What’s different is the measuring, and being strict about giving clear facts that can be quoted.",
      },
      {
        q: "Can you guarantee ChatGPT will recommend us?",
        a: "No, and be careful of anyone who does. Answers change from day to day and person to person. We can measure a fixed set of questions over time and show whether you’re named more often.",
      },
      {
        q: "How long does it take?",
        a: "Fixing a wrong listing can show up in weeks. Becoming a source that gets quoted takes longer, because other sites need reasons to mention you.",
      },
    ],
    related: ["content-generation", "web-design", "review-management"],
    metaTitle: "AI search visibility (GEO) in Australia",
    metaDescription:
      "Find out what ChatGPT, Gemini and Google’s AI answers say about your business, fix what’s wrong and give them something worth quoting.",
    updated: "2026-12-25",
  },
  {
    slug: "paid-social-ads",
    group: "found",
    name: "Paid social ads",
    note: "Meta, TikTok and LinkedIn ads, tested weekly",
    formLabel: "Paid social ads",
    headline: "More ads tested. Same number of late nights.",
    intro:
      "On Facebook, Instagram and TikTok, the ad itself does most of the work, and good ones wear out. An agent watches what’s tiring, drafts the next batch and lines up the test. You choose what runs.",
    agent: "Watches each ad’s cost and fatigue. Drafts new hooks, cuts and copy for the next test.",
    you: "Every ad before it runs, and every dollar.",
    agentJobs: [
      "Checks cost per lead or sale by ad every morning",
      "Flags ads people have seen too many times",
      "Drafts new openings, captions and edits from what worked",
      "Matches leads to sales, so cheap junk leads don’t look good",
    ],
    yourJobs: ["Approve creative and claims", "Set the budget and the cost you can live with", "Tell us which leads were any good"],
    included: [
      { title: "Account and tracking set-up", body: "Pixel, server-side events and lead forms checked before any money is spent." },
      { title: "A testing plan", body: "One thing changed at a time, so you learn why something won." },
      { title: "New creative", body: "Statics and short videos made for the feed. See our video ads service for how." },
      { title: "Lead quality loop", body: "Your sales notes feed back into the account, so it looks for buyers and not form-fillers." },
    ],
    worksWith: "Meta Ads (Facebook and Instagram), TikTok Ads, LinkedIn Ads, YouTube, and your CRM.",
    run: run(
      "An ad that’s wearing out",
      "A skincare store’s best ad stops pulling its weight. The next test is ready before anyone notices.",
      [
        "06:30 Best ad’s cost per sale is up from $24 to $37 in nine days",
        "06:31 Average person has now seen it five times",
        "06:40 Drafts four new openings for the same video",
        "*08:45 Marketing lead approves two, bins one, rewrites one",
        "08:46 Sets up the test at $30 a day each",
        "08:46 Adds a check for Monday",
      ],
    ),
    faqs: [
      {
        q: "How much do we need to spend?",
        a: "Enough to get a few dozen results a month from each thing you test. Below that you’re reading noise. We’ll work the number out with you from your price and margin before you commit.",
      },
      {
        q: "Do you do the ads or just the reports?",
        a: "Both. The agent drafts and watches, we run the account, and you approve what goes live.",
      },
      {
        q: "Our leads are cheap but terrible. Can you fix that?",
        a: "Often. It usually means the platform is being told that any form fill is a success. We send back which leads turned into customers, and tighten the form.",
      },
    ],
    related: ["ai-ugc-video-ads", "ai-search-ads", "lead-management"],
    metaTitle: "AI-run Facebook, Instagram and TikTok ads",
    metaDescription:
      "An AI agent watches your paid social ads daily, spots the tired ones and drafts the next test. You approve every ad and every budget change.",
    updated: "2026-12-25",
  },
  {
    slug: "social-media-content",
    group: "found",
    name: "Social media content",
    note: "A month of posts drafted from real work",
    formLabel: "Social media content",
    headline: "Post like someone works there.",
    intro:
      "Most business accounts go quiet because nobody has time, or fill up with posts that could be about anyone. We build an agent that turns what happened this week into drafts, in your voice, for the places your customers look.",
    agent: "Collects photos, jobs and questions from your week. Turns them into drafts sized for each channel.",
    you: "What’s true, what’s private and what gets posted.",
    agentJobs: [
      "Asks your team for one photo and one line, by text",
      "Drafts posts, captions and short clips from what comes back",
      "Cuts one long video or article into several posts",
      "Sorts comments and messages, and drafts replies",
    ],
    yourJobs: ["Send the raw material", "Approve the week’s posts in one sitting", "Answer the comments that need a person"],
    included: [
      { title: "Voice guide", body: "How you sound, what you’d never say, and examples of both." },
      { title: "Content plan", body: "A few regular themes your customers care about, so nobody starts from a blank page." },
      { title: "Approval queue", body: "One screen for the week. Approve, edit or drop each post." },
      { title: "Monthly read-out", body: "Which posts led to enquiries, not just which got likes." },
    ],
    worksWith: "Instagram, Facebook, LinkedIn, TikTok, YouTube Shorts, Google Business Profile, Canva and most schedulers.",
    run: run("One photo from a building site", "A builder texts a photo at smoko. By lunch there are three posts to approve.", [
      "10:05 Photo and a line arrive by text: “slab poured, beat the rain”",
      "10:06 Checks the photo for faces, plates and the client’s address",
      "10:08 Blurs a number plate and drafts three versions",
      "*12:20 Office manager approves two and fixes the suburb",
      "12:21 Schedules Instagram for 5pm and LinkedIn for tomorrow",
    ]),
    faqs: [
      {
        q: "Will it sound like AI?",
        a: "It will if it’s fed nothing. The drafts start from your photos, jobs and words, and we test them against posts you’ve already written and like.",
      },
      {
        q: "Do you reply to comments for us?",
        a: "The agent drafts replies to the simple ones. Complaints and anything personal go straight to your team.",
      },
      { q: "How many posts a week?", a: "As many as you have something to say about. Two honest posts beat ten filler ones." },
    ],
    related: ["ai-video-production", "content-generation", "review-management"],
    metaTitle: "AI social media content, approved by you",
    metaDescription:
      "An AI agent turns your week’s photos, jobs and questions into social posts in your own voice. Your team approves the lot in one sitting.",
    updated: "2026-12-25",
  },
  {
    slug: "email-marketing",
    group: "found",
    name: "Email marketing",
    note: "Newsletters and flows people open",
    formLabel: "Email marketing",
    inPlans: true,
    headline: "Send fewer emails. Make them worth opening.",
    intro:
      "Your list is the one audience you own. An agent works out who should hear what, drafts the newsletter and the automatic emails, and keeps an eye on who’s gone quiet. You decide what’s worth sending.",
    agent: "Groups your list, drafts newsletters and flows, and tests subject lines.",
    you: "The offer, the tone and the send button.",
    agentJobs: [
      "Groups people by what they bought or asked about",
      "Drafts welcome, abandoned cart, reorder and win-back emails",
      "Turns the month’s news into one readable newsletter",
      "Stops emailing people who never open, before it hurts delivery",
    ],
    yourJobs: ["Choose the offers", "Approve each email before its first send", "Tell it what customers said back"],
    included: [
      { title: "List clean-up", body: "Dead addresses and duplicates out, and opt-outs respected everywhere." },
      { title: "The flows that earn", body: "Welcome, cart, after-purchase and win-back first. Newsletters after that." },
      { title: "Delivery check", body: "The domain records Gmail and Outlook look for, so you don’t land in spam." },
      {
        title: "Honest numbers",
        body: "Orders and replies. Apple’s privacy settings make open rates unreliable, so we don’t lean on them.",
      },
    ],
    worksWith: "Klaviyo, Mailchimp, ActiveCampaign, HubSpot, Campaign Monitor and Shopify Email.",
    run: run("The coffee that’s about to run out", "A roaster’s reorder email goes out when it’s useful.", [
      "05:30 Works out who bought a 1kg bag about four weeks ago",
      "05:31 Finds 63 people. Leaves out nine who’ve already reordered",
      "05:33 Drafts a short email with their last roast in it",
      "*07:45 Roaster approves, and swaps in a new Ethiopian for filter drinkers",
      "07:46 Sends 54 and watches for replies",
      "15:10 Two people replied with questions. Drafts both answers",
    ]),
    faqs: [
      {
        q: "How often should we email?",
        a: "As often as you have something useful to say. For many stores that’s weekly, for a law firm it might be quarterly. Unsubscribes will tell you if you’re wrong.",
      },
      {
        q: "Can we email people who bought from us once?",
        a: "Often yes, about related things, because consent can be inferred from the sale. Every email still needs your details and a working unsubscribe. A bought list is a no.",
      },
      { q: "Will you move us to a new platform?", a: "Only if yours is costing you money. The one you have is usually fine." },
    ],
    rules: {
      title: "The Spam Act, briefly",
      points: [
        "You need consent, given or fairly inferred.",
        "Say who you are and how to reach you.",
        "Make unsubscribing easy, and act on it.",
      ],
      sources: [{ label: "ACMA: avoid sending spam", href: "https://www.acma.gov.au/avoid-sending-spam" }],
    },
    related: ["database-reactivation", "content-generation", "ai-product-photography"],
    metaTitle: "AI email marketing for stores and services",
    metaDescription:
      "An AI agent groups your list and drafts newsletters, cart reminders and win-back emails. You choose the offers and approve each one.",
    updated: "2026-12-25",
  },
];
