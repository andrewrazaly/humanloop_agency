export type PostBlock = { h: string } | { p: string } | { list: string[] };
export type Post = {
  slug: string;
  title: string;
  summary: string;
  updated: string;
  blocks: PostBlock[];
  sources?: { label: string; href: string }[];
  service?: { label: string; href: string };
};

export const posts: Post[] = [
  {
    slug: "project-buffet-ai-agents-autonomous-trading",
    title: "Project Buffet: can AI agents make money on their own?",
    summary:
      "The question is easy to ask and hard to test fairly. Here’s how we’d set up the experiment, and what would count as an answer.",
    updated: "2026-12-25",
    blocks: [
      { p: "Give an AI agent some money, a goal and an internet connection. Come back in 90 days. Is there more money?" },
      {
        p: "People ask us a version of this question a lot. It’s a good one, because it forces you to be exact about what “on their own” means. This article sets out how to test it properly. It describes an experiment, not results. If we publish numbers, we’ll publish the statements behind them too.",
      },
      { h: "What makes it hard to test" },
      {
        p: "Most stories about money-making agents leave something out. Someone chose the market. Someone fixed the login when it broke. Someone quietly stopped the version that was losing.",
      },
      {
        p: "Luck is the other problem. Run enough agents for a few months and one will look like a genius. One good run tells you very little.",
      },
      { h: "The setup" },
      {
        list: [
          "A fixed amount of money that nobody can top up",
          "Several agents, each with one way to earn: writing, research, small online products",
          "The same rules and the same starting amount for each",
          "A comparison: the same money left in a savings account",
          "Every cost counted, including the AI usage and the hours people spend on it",
        ],
      },
      { h: "Where a person stays involved" },
      {
        p: "Some decisions shouldn’t be handed over, even in an experiment. A person approves anything that signs a contract, contacts a stranger, claims a fact in public or moves more than a set amount of money.",
      },
      { p: "That makes the test less dramatic. It also makes it closer to how a sensible business would run one of these agents." },
      { h: "What would count as an answer" },
      {
        p: "Profit after all costs, compared with the savings account, across several runs. And a count of how many times a person had to step in, with the reason each time.",
      },
      {
        p: "That second number is the one we care about. An agent that makes $100 and needs ten hours of rescuing hasn’t made any money. The useful question for most businesses isn’t whether an agent can work alone. It’s how little help it needs to do good work.",
      },
    ],
  },
  {
    slug: "ai-agent-collaboration-multi-agent-orchestration",
    title: "One agent or several? How to decide",
    summary: "Splitting a job between agents can make it more reliable, or just harder to fix. A short guide to telling which.",
    updated: "2026-12-25",
    blocks: [
      {
        p: "It’s tempting to draw a diagram with eight agents talking to each other. It looks like a company. Before you build it, ask whether one agent with a good checklist would do.",
      },
      { h: "Start with one" },
      {
        p: "One agent is easier to test, cheaper to run and simpler to fix. When something goes wrong there’s one place to look. For most small-business jobs, such as answering enquiries, checking ads or drafting an article, one is enough.",
      },
      { h: "When to split the job" },
      {
        list: [
          "The steps need different access. The agent that reads customer emails shouldn’t be the one that can issue refunds.",
          "One step checks another. A second agent looking for mistakes catches more than asking the first to check itself.",
          "The steps can run at the same time, and waiting for them one by one is too slow.",
        ],
      },
      { p: "If none of those apply, splitting the job adds places for it to break." },
      { h: "The handover is where it goes wrong" },
      {
        p: "Agents fail at handovers the same way people do. Something gets assumed and not said. Write down exactly what one passes to the next, and stop the run if a piece is missing. A job that stops and asks is better than one that carries on with a guess.",
      },
      { h: "Someone has to be in charge" },
      {
        p: "When two agents disagree, a person should decide, at least until you know which one tends to be right. Put that decision in front of someone who knows the business, show them both answers, and keep a record of what they chose. After a few weeks you’ll have a rule.",
      },
    ],
  },
  {
    slug: "building-ethical-ai-responsible-automation-framework",
    title: "Where to put the person: five places an agent should stop",
    summary: "You don’t need to approve everything an AI agent does. You do need to approve these.",
    updated: "2026-12-25",
    blocks: [
      {
        p: "Approving every step of an automated job is slower than doing it yourself. Approving nothing is how you end up apologising to a customer. The skill is in choosing where the agent stops.",
      },
      { p: "These are the five places we put a person first." },
      { h: "1. Before money moves" },
      {
        p: "Refunds, discounts, ad budgets, payments. You can set a limit later, such as refunds under $50 going through alone. Start with none.",
      },
      { h: "2. Before it speaks for you in public" },
      { p: "Articles, posts, replies to reviews. A wrong fact with your name on it lasts longer than the time it saved." },
      { h: "3. Before something can’t be undone" },
      { p: "Deleting records, cancelling bookings, emailing a whole list. If there’s no undo button, a person should press the button." },
      { h: "4. When it’s about someone’s situation" },
      {
        p: "Health, legal trouble, money problems, a complaint from someone upset. An agent can sort these and bring them to the right person quickly. It shouldn’t be the one who answers.",
      },
      { h: "5. When it isn’t sure" },
      {
        p: "Agents rarely say so unless you ask them to. Build in the question: is this like the examples you were given? If the answer is no, it stops.",
      },
      { h: "Then loosen it" },
      {
        p: "Count how often you change what the agent wrote. If it’s been weeks since you edited a certain kind of reply, let that kind go out alone and keep reading the log. If you start finding mistakes again, take it back.",
      },
    ],
  },
  {
    slug: "ai-receptionist-cost-australia",
    title: "What does an AI receptionist cost in Australia?",
    summary: "Published prices run from about $50 to $500 a month. Here’s what moves the number, and when a person is still cheaper.",
    updated: "2026-12-25",
    service: { label: "Our AI voice receptionist", href: "/services/ai-voice-receptionist" },
    blocks: [
      {
        p: "Most small businesses will pay between $50 and $500 a month for an AI that answers the phone. That comes from price guides published in Australia in 2026. Nearly all of them are written by companies that sell one, so treat the figures as a rough guide and ask for a written quote.",
      },
      { h: "The going rates" },
      {
        list: [
          "Set it up yourself: about $49 to $99 a month, sometimes less with few minutes included",
          "Someone sets it up and looks after it: about $149 to $497 a month, with $299 in the middle of one survey",
          "Set-up fee: often nothing, otherwise about $500 to $2,500",
          "Pay as you go: around 27.5 cents a minute at one provider, with no monthly fee",
          "Going over your limit: about $2.50 to $3 a call at the ones that charge by the call",
        ],
      },
      { h: "What a person costs" },
      {
        p: "One guide puts an in-house receptionist at about $5,200 to $6,800 a month once super and leave are counted. A human answering service starts from about $25 to $50 a month plus a charge for each call, and rises to $800 or more with volume and after-hours cover.",
      },
      {
        p: "So for a handful of calls a week, a human answering service can cost less than an AI one. The AI gets cheaper as calls go up, and at 2am.",
      },
      { h: "Four things that change the price" },
      {
        list: [
          "Minutes. Look at your phone bill for the real number, not a guess.",
          "What it has to do. Taking a message is simple. Booking into your job system isn’t.",
          "How many numbers, locations and opening hours it has to know about.",
          "Who fixes it when your prices change.",
        ],
      },
      { h: "Work out if it’s worth it" },
      {
        p: "Count last month’s missed calls. Say it’s 40, and one in ten would have booked a $300 job. That’s $1,200, and it makes a $300 bill easy to justify. If you missed six, leave it for now. Those numbers are an example, so use yours.",
      },
      { h: "Ask before you sign" },
      {
        list: [
          "Does it say it’s an AI, and that the call is recorded?",
          "What happens when a caller asks for a person?",
          "Can I read or listen to every call?",
          "Do I keep my number if I leave?",
          "Where are recordings stored, and for how long?",
        ],
      },
    ],
    sources: [
      { label: "Sabiya: AI receptionist cost in Australia", href: "https://www.sabiya.com.au/blog/ai-receptionist-cost-australia" },
      { label: "OneBookPlus: 2026 prices", href: "https://onebookplus.com.au/blog/ai-receptionist-australian-small-business" },
      { label: "AI Staff: comparison of 34 services", href: "https://aistaff.au/" },
      { label: "Straight Sites: AI receptionist cost", href: "https://straightsites.com.au/answers/ai-receptionist-cost" },
      { label: "Miyai: AI receptionist cost", href: "https://miyai.ai/ai-receptionist-cost-australia" },
    ],
  },
  {
    slug: "ai-invoice-reminders-australia-rules",
    title: "Chasing late invoices with AI: what’s allowed in Australia",
    summary: "The regulators’ guideline covers your own invoices too. Here are the hours, the limits and where a person should take over.",
    updated: "2026-12-25",
    service: { label: "Our invoice collection service", href: "/services/invoice-collection" },
    blocks: [
      {
        p: "You can use AI to chase your own unpaid invoices. The same limits apply as if you did it yourself. The ACCC and ASIC publish a debt collection guideline, and it covers a business collecting its own debts, not only debt collectors.",
      },
      {
        p: "It’s guidance and doesn’t have the force of law. But it explains how the two regulators read the laws they enforce, so it’s a sensible line to stay behind.",
      },
      { h: "When you can call" },
      { list: ["Monday to Friday: 7:30am to 9pm", "Weekends: 9am to 9pm", "National public holidays: don’t"] },
      { p: "Go by the customer’s time, not yours. In summer, Perth is three hours behind Sydney." },
      { h: "How often" },
      {
        p: "No more than three times a week or ten times a month, and only when there’s a reason to. That’s a ceiling and not a target. Three reminders a week about a $90 invoice isn’t reasonable just because it fits under the limit.",
      },
      {
        p: "This is where automatic reminders get people into trouble. If your accounting software, your email tool and an AI caller are all chasing the same person, the contacts add up. Something has to keep one count.",
      },
      { h: "When the AI should stop" },
      {
        list: [
          "They say the invoice is wrong. Stop the reminders until a person has looked at it.",
          "They say they can’t pay. A person should talk about a plan.",
          "They mention illness, a death, family violence or being unable to cope. A person, straight away and gently.",
          "They ask you to contact someone else, such as an accountant or a financial counsellor.",
        ],
      },
      { h: "What it should never say" },
      {
        p: "Nothing false. That includes threats you don’t mean, made-up fees, or suggesting that court action has started when it hasn’t. Keep a written list of phrases it isn’t allowed to use, and check the log.",
      },
      { h: "A sequence that works for most" },
      {
        list: [
          "Three days before it’s due: a friendly note with the invoice attached",
          "One day after: “Just in case this slipped through”, with a way to pay",
          "Seven days after: a short, plain reminder",
          "Fourteen days after: a person rings",
          "Thirty days after: a person decides what happens next",
        ],
      },
      { p: "This is general information, not legal advice. If you’re thinking of going further than a reminder, talk to a lawyer first." },
    ],
    sources: [
      {
        label: "ASIC RG 96: debt collection guideline for collectors and creditors",
        href: "https://download.asic.gov.au/media/hw4nf11g/rg96-published-13-april-2021.pdf",
      },
      { label: "Moneysmart: dealing with debt collectors", href: "https://moneysmart.gov.au/managing-debt/dealing-with-debt-collectors" },
      { label: "ACCC: debt collection rules", href: "https://www.accc.gov.au/business/debt/debt-collection-rules" },
    ],
  },
  {
    slug: "ai-ugc-ads-australia-rules",
    title: "Can you use AI people in your ads?",
    summary: "Yes, until one of them pretends to be a customer. How to use AI presenters without making a fake testimonial.",
    updated: "2026-12-25",
    service: { label: "Our UGC product video ads", href: "/services/ai-ugc-video-ads" },
    blocks: [
      {
        p: "Tools like Higgsfield can turn a few product photos into a video of someone holding the product and talking about it. The person doesn’t exist. That’s fine for showing how a thing works. It’s a problem the moment they say “I’ve used this for a month and my skin has never been better.”",
      },
      { h: "Where the line is" },
      {
        p: "The ACCC says it’s against the law for a business to create fake or misleading reviews, or to arrange for others to. A made-up person describing a made-up experience is hard to see as anything else.",
      },
      {
        p: "The regulator has acted on something milder. PhotobookShop paid $39,600 in penalties over influencer reviews it posted on Instagram. In that case the influencers were real people.",
      },
      {
        p: "We haven’t found Australian guidance written specifically about AI presenters, so we go by the general rule: don’t mislead anyone about who’s talking or what happened.",
      },
      { h: "Fine" },
      {
        list: [
          "“Here’s how the lid locks.”",
          "“It holds 750ml and fits a car cup holder.” If it does",
          "Showing the product in a kitchen, a gym bag or a tent",
          "Reading out a real review, with permission, and saying whose it is",
        ],
      },
      { h: "Not fine" },
      {
        list: [
          "“I bought this after my friend told me about it.”",
          "Before-and-after pictures of a result nobody had",
          "Someone in a white coat who sounds like a doctor",
          "Showing a colour, size or part that isn’t in the box",
        ],
      },
      { h: "Check the product, frame by frame" },
      {
        p: "AI video still bends logos, changes buttons and adds fingers. If the ad shows something the customer won’t receive, it’s misleading even though nobody meant it. Watch it slowly, with the product in your hand.",
      },
      { h: "Say it’s AI" },
      {
        p: "Ad platforms have their own labelling rules, and they change. Check the current ones for each platform before you publish. We’d label it even where nobody asks. People mind being fooled much more than they mind AI.",
      },
      { h: "When to hire a real creator" },
      {
        p: "When the point is trust: skincare, supplements, anything for babies. Or when the person’s taste is the reason to watch. AI is good for the other twenty versions you want to test.",
      },
    ],
    sources: [
      {
        label: "ACCC: online product and service reviews",
        href: "https://www.accc.gov.au/business/advertising-and-promotions/online-product-and-service-reviews",
      },
      {
        label: "ACCC: PhotobookShop pays penalties",
        href: "https://www.accc.gov.au/media-release/photobookshop-pays-penalties-for-influencer-reviews",
      },
      { label: "Higgsfield: AI product videos", href: "https://higgsfield.ai/blog/ai-product-videos-no-studio" },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const postDate = (iso: string) =>
  new Intl.DateTimeFormat("en-AU", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
