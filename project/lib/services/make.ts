import { run, type Service } from "./types";

export const make: Service[] = [
  {
    slug: "ai-ugc-video-ads",
    group: "make",
    name: "UGC product video ads",
    note: "Creator-style product videos made with AI",
    formLabel: "UGC product video ads",
    headline: "UGC product videos, without the shoot.",
    intro:
      "Short vertical videos where someone picks up your product and shows it off. We make them with Higgsfield and other AI video tools, from your product photos. You get many versions to test for the effort of filming one.",
    agent: "Turns product photos into scripts, scenes and finished cuts, with a different opening on each.",
    you: "The claims, the look, and which cuts go out.",
    agentJobs: [
      "Reads your reviews and product page for what buyers care about",
      "Writes several openings, because the first two seconds decide it",
      "Generates the presenter, setting and product shots",
      "Cuts versions for Reels, TikTok and Shorts, with captions",
    ],
    yourJobs: ["Check the product looks right, down to the label", "Approve every claim", "Pick the cuts to test"],
    included: [
      { title: "Scripts and hooks", body: "Written from what customers say about the product, not from a template." },
      {
        title: "Product accuracy pass",
        body: "AI video can bend a logo or change a lid. We check every frame that shows the product and redo what’s wrong.",
      },
      {
        title: "A set to test",
        body: "The same video with different openings, presenters and endings, named so you can read the results.",
      },
      { title: "Files you own", body: "Vertical, square and wide, with and without captions, ready to upload." },
    ],
    worksWith: "Higgsfield and other AI video models, your Shopify or WooCommerce product feed, Meta Ads, TikTok Ads and YouTube.",
    run: run("Six videos for a drink bottle", "From four product photos to a set of ads ready to test.", [
      "09:00 Reads 212 reviews. “Doesn’t leak in my bag” comes up most",
      "09:10 Writes six openings, three of them about leaking",
      "09:40 Generates presenter, gym bag and bottle shots",
      "10:15 Rejects two shots: the lid is the wrong shape",
      "*11:30 Brand manager approves four, asks for a different kitchen in one",
      "11:55 Re-cuts it, adds captions and exports for Reels and TikTok",
    ]),
    faqs: [
      {
        q: "Can an AI presenter say “I love this product”?",
        a: "We won’t make that. An AI person hasn’t used your product, so a fake customer story is a fake testimonial. Presenters can show it, explain it and demonstrate it. If you want customer words, we use real reviews from real customers, with permission.",
      },
      {
        q: "Will people know it’s AI?",
        a: "Some will. TikTok and Meta have their own rules about labelling AI-made ads, and we label where they require it. For some products a real creator is still the better choice, and we’ll say so.",
      },
      {
        q: "What do you need from us?",
        a: "Clear photos of the product from a few angles, the claims you can back up, and one person who can say yes.",
      },
      {
        q: "How long is each video?",
        a: "Usually 10 to 30 seconds. Most tools generate short clips, so longer ads are edited together from several.",
      },
    ],
    rules: {
      title: "What the rules say about fake customers",
      points: [
        "The ACCC says it’s against the law for a business to create fake or misleading reviews, or arrange for others to.",
        "PhotobookShop paid $39,600 in penalties over influencer reviews it posted on Instagram.",
        "So AI presenters in our videos demonstrate. They never pose as customers.",
      ],
      sources: [
        {
          label: "ACCC: online reviews",
          href: "https://www.accc.gov.au/business/advertising-and-promotions/online-product-and-service-reviews",
        },
        {
          label: "ACCC: PhotobookShop penalties",
          href: "https://www.accc.gov.au/media-release/photobookshop-pays-penalties-for-influencer-reviews",
        },
      ],
    },
    related: ["paid-social-ads", "ai-product-photography", "ai-video-production"],
    more: [
      "Before you publish one, read [the Australian rules on AI people in ads](/blog/ai-ugc-ads-australia-rules).",
      "Selling online? See [AI automation for online stores](/industries/online-stores).",
    ],
    updated: "2026-12-25",
  },
  {
    slug: "ai-video-production",
    group: "make",
    name: "AI video production",
    note: "Explainers, brand films and training videos",
    formLabel: "AI video production",
    headline: "The video you couldn’t justify filming.",
    intro:
      "Explainers, launch films, staff training, a version for every state. AI makes the scenes that used to need a crew, a location and a second trip. A person still writes the idea, directs it and decides when it’s finished.",
    agent: "Drafts the script and storyboard, generates scenes and voice, and builds the first cut.",
    you: "The idea, the script and the final cut.",
    agentJobs: [
      "Turns a brief or a document into a script and storyboard",
      "Generates scenes that match one look from start to finish",
      "Adds voice-over, music and captions",
      "Re-cuts for other lengths, languages and channels",
    ],
    yourJobs: [
      "Approve the script before anything is made",
      "Lend a real voice, face or location where it matters",
      "Sign off the final cut",
    ],
    included: [
      { title: "Storyboard first", body: "Still frames you can change your mind about, before we spend time on motion." },
      { title: "One consistent look", body: "The same light, colour and characters in every shot." },
      { title: "Real footage mixed in", body: "Your team and your place are the part AI can’t make. We’ll use what you have." },
      { title: "Easy updates", body: "When the price or the policy changes, we replace that line and not the whole film." },
    ],
    worksWith: "Higgsfield, Veo, Kling, HeyGen and ElevenLabs, chosen shot by shot, plus your own footage.",
    run: run("A safety induction in four languages", "A warehouse swaps a 40-page PDF for a six-minute video.", [
      "09:00 Reads the induction document and pulls out 11 rules",
      "09:20 Drafts a six-minute script and 24 storyboard frames",
      "*13:00 Safety manager fixes the forklift section and approves",
      "14:00 Generates scenes and voice, adds shots from the real site",
      "*16:30 Safety manager signs off the English version",
      "17:10 Makes three more languages, sent to native speakers to check",
    ]),
    faqs: [
      {
        q: "Can you clone my voice or face?",
        a: "Yes, with your written permission, and only for the uses you agree to. We don’t copy anyone who hasn’t said yes.",
      },
      {
        q: "When is filming still better?",
        a: "When the point is that it’s real: your people, your workshop, a customer telling their own story. AI is good at everything around that.",
      },
      {
        q: "Who owns the finished video?",
        a: "You get the final files to use as you like. Copyright in purely AI-made material is still unsettled in Australia, so we’ll tell you which parts were made by people.",
      },
    ],
    related: ["ai-ugc-video-ads", "social-media-content", "ai-training"],
    updated: "2026-12-25",
  },
  {
    slug: "ai-product-photography",
    group: "make",
    name: "Product photos and listings",
    note: "Images and descriptions for a whole range",
    formLabel: "Product photos and listings",
    headline: "Forty new products. All of them listed by Friday.",
    intro:
      "New stock sits in boxes because nobody has time to shoot and write it up. An agent takes a phone photo and a supplier sheet and prepares the images, title, description and tags. You check that it matches what’s in the box.",
    agent: "Cleans up photos, builds scenes, and writes titles, descriptions, sizes and tags.",
    you: "Colour, size and truth. Then publish.",
    agentJobs: [
      "Cuts out and corrects plain phone photos",
      "Places the product in scenes that suit your brand",
      "Writes titles, descriptions and alt text from the supplier sheet",
      "Fills in categories, sizes and tags, and flags anything missing",
    ],
    yourJobs: ["Take a clear photo", "Check colour and size against the real thing", "Publish"],
    included: [
      { title: "One art direction", body: "The same light and background across the range, so the store looks like one store." },
      { title: "Accuracy rules", body: "Scenes can change. The product can’t. If a detail shifts, the image is thrown out." },
      { title: "Search-ready listings", body: "Titles that say what the product is in the words people search for." },
      { title: "Bulk loading", body: "Everything arrives in your store as a draft, never live." },
    ],
    worksWith: "Shopify, WooCommerce, Amazon, eBay, Google Merchant Center and supplier spreadsheets.",
    run: run("A carton of ceramics", "A homewares store lists new stock from phone photos.", [
      "13:00 Receives 18 phone photos and one supplier spreadsheet",
      "13:06 Matches photos to codes. Two have no match",
      "13:20 Prepares white-background and shelf images",
      "13:25 Writes 16 listings and flags one with no height",
      "*14:10 Store owner measures the vase, fixes one glaze colour, approves",
      "14:11 Publishes 16 and leaves two waiting for photos",
    ]),
    faqs: [
      {
        q: "Is it legal to use AI images of products?",
        a: "Yes, as long as they don’t mislead. If the picture shows a colour, size or part that the customer won’t receive, that’s a problem. Our accuracy rules exist for that.",
      },
      {
        q: "Do we still need a photographer?",
        a: "For your hero products and people wearing or using them, often yes. For the other two hundred, probably not.",
      },
      {
        q: "Can it fix the listings we already have?",
        a: "Yes. It’s a good first job: the agent finds thin descriptions, missing alt text and odd sizes, and works through them.",
      },
    ],
    related: ["ai-ugc-video-ads", "web-design", "content-generation"],
    more: ["For the rest of the shop, see [AI automation for online stores](/industries/online-stores)."],
    updated: "2026-12-25",
  },
  {
    slug: "web-design",
    group: "make",
    name: "Web design",
    note: "Fast sites that get enquiries",
    formLabel: "Web design",
    headline: "A website that earns its keep.",
    intro:
      "We design and build websites and landing pages for Australian businesses. AI speeds up the drafting, building and testing. The thinking about your customers, and the taste, come from people.",
    agent: "Drafts pages, writes code, checks speed, links and accessibility on every change.",
    you: "What you sell, how you want to come across, and the launch.",
    agentJobs: [
      "Audits the old site: speed, broken links, pages people leave",
      "Drafts page structure and copy from customer questions",
      "Builds and tests on phones, tablets and desktops",
      "Keeps checking after launch and reports what broke",
    ],
    yourJobs: ["Tell us who your best customers are", "Approve the design and the words", "Say when it goes live"],
    included: [
      { title: "Design from scratch", body: "Built around your business, not a theme with your logo on it." },
      { title: "Search basics done properly", body: "Clear titles, a sitemap, fast pages, and redirects so old links keep working." },
      { title: "Landing pages for ads", body: "One page, one offer, measured from click to enquiry." },
      { title: "Yours to keep", body: "You own the domain, the content and the code." },
    ],
    worksWith: "Next.js, Webflow, WordPress, Shopify and Framer, with Google Analytics and Search Console.",
    run: run("A slow site and a missing form", "The first morning’s audit for an electrician’s website.", [
      "09:00 Checks all 34 pages on a phone connection",
      "09:04 Home page takes 7 seconds. Two photos are 9MB each",
      "09:06 Quote form says “sent” but no email arrives",
      "09:20 Drafts a fix list in order of lost enquiries",
      "*10:00 Owner approves the form and photo fixes for today",
      "10:40 Both fixed and tested on a copy of the site, ready to go live",
    ]),
    faqs: [
      {
        q: "How much does a website cost?",
        a: "A new site of up to five pages is $1,999. A larger one, up to 25 pages and connected to your booking, store or CRM system, is $10,000. Both include GST. If you only need the current one fixed, start with the $249 review.",
      },
      {
        q: "Will I lose my Google rankings?",
        a: "You can if old pages vanish. We list every address on the old site, redirect the ones that change and check them after launch.",
      },
      { q: "Can I update it myself?", a: "Yes. We’ll set up editing for the parts you change often and show whoever will be doing it." },
      { q: "Is it just AI-generated?", a: "No. AI helps us draft and test faster. A person designs it, and you approve every page." },
    ],
    extra: {
      title: "Web design in Brisbane",
      points: [
        {
          title: "First, the plan",
          body: "Who your best customers are, what they ask before they buy, and what the page should get them to do.",
        },
        {
          title: "Then a site you can click",
          body: "You see it working on your own phone before it’s public, and change the words and the design until it sounds like you.",
        },
        {
          title: "Then it goes live",
          body: "Old addresses are redirected, forms are tested with real messages, and your team gets a lesson in editing it.",
        },
        {
          title: "What it costs",
          body: "$249 for a review and one fix, $1,999 for up to five pages, $10,000 for up to 25 with your booking system, store or CRM connected. Including GST.",
        },
      ],
    },
    related: ["app-development", "ai-search-visibility", "content-generation"],
    updated: "2026-12-25",
  },
];
