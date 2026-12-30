import type { Compare } from "@/components/site/compare-table";
import { accountants } from "./articles/ai-for-accountants-australia";
import { batch1b } from "./articles/batch-1b";
import { batch2 } from "./articles/batch-2";
import { batch3 } from "./articles/batch-3";
import { afterHours } from "./articles/after-hours-answering-service-australia";
import { answeringService } from "./articles/ai-answering-service-vs-ai-receptionist";
import { chatbot } from "./articles/ai-chatbot-for-small-business-australia";
import { humanInTheLoop } from "./articles/human-in-the-loop-ai-for-business";
import { tradies } from "./articles/ai-receptionist-for-tradies";

/** Paragraphs and lists can hold links, written as [words](/address). */
export type PostBlock = { h: string } | { p: string } | { list: string[] } | { steps: string[] } | { table: Compare };
export type Post = {
  slug: string;
  title: string;
  summary: string;
  /** The day it first goes live, Brisbane time. A future date keeps it hidden until then. Leave it out if you aren’t sure. */
  published?: string;
  /** The day its words last changed. Shown on the page and to Google. */
  updated: string;
  blocks: PostBlock[];
  faqs?: { q: string; a: string }[];
  sources?: { label: string; href: string }[];
  service?: { label: string; href: string };
};

/** All three were released together on 28 December 2026. Change one to false to take that batch off the site. */
const BATCH_1B_RELEASED: boolean = true;
const BATCH_2_RELEASED: boolean = true;
const BATCH_3_RELEASED: boolean = true;

const all: Post[] = [
  ...(BATCH_1B_RELEASED ? batch1b : []),
  ...(BATCH_2_RELEASED ? batch2 : []),
  ...(BATCH_3_RELEASED ? batch3 : []),
  tradies,
  answeringService,
  afterHours,
  accountants,
  chatbot,
  humanInTheLoop,
  {
    slug: "project-buffet-ai-agents-autonomous-trading",
    title: "Project Buffet: can AI agents make money on their own?",
    summary:
      "The question is easy to ask and hard to test fairly. Here’s how we’d set up the experiment, and what would count as an answer.",
    published: "2025-08-10",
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
        p: "That second number is the one we care about. An agent that makes $100 and needs ten hours of rescuing hasn’t made any money. The useful question for most businesses isn’t whether an agent can work alone. It’s how little help it needs to do good work. That’s how we build [AI agents for a business](/services/ai-agents), and you can read [the tests other people have published](/research) while you wait for ours.",
      },
    ],
  },
  {
    slug: "ai-agent-collaboration-multi-agent-orchestration",
    title: "One agent or several? How to decide",
    summary: "Splitting a job between agents can make it more reliable, or just harder to fix. A short guide to telling which.",
    published: "2025-08-10",
    updated: "2026-12-25",
    blocks: [
      {
        p: "It’s tempting to draw a diagram with eight agents talking to each other. It looks like a company. Before you build it, ask whether one agent with a good checklist would do.",
      },
      { h: "Start with one" },
      {
        p: "One agent is easier to test, cheaper to run and simpler to fix. When something goes wrong there’s one place to look. For most small-business jobs, such as answering enquiries, checking ads or drafting an article, one is enough. It’s how we start every [custom AI agent](/services/ai-agents).",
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
        p: "When two agents disagree, a person should decide, at least until you know which one tends to be right. Put that decision in front of someone who knows the business, show them both answers, and keep a record of what they chose. After a few weeks you’ll have a rule. If nobody has time to watch for that, it’s a job you can [hand to someone](/services/managed-ai).",
      },
    ],
  },
  {
    slug: "building-ethical-ai-responsible-automation-framework",
    title: "Where to put the person: five places an agent should stop",
    summary: "You don’t need to approve everything an AI agent does. You do need to approve these.",
    published: "2025-08-10",
    updated: "2026-12-25",
    blocks: [
      {
        p: "Approving every step of an automated job is slower than doing it yourself. Approving nothing is how you end up apologising to a customer. The skill is in choosing where the agent stops.",
      },
      { p: "New to the idea? Start with [human-in-the-loop AI](/blog/human-in-the-loop-ai-for-business)." },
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
        p: "Count how often you change what the agent wrote. If it’s been weeks since you edited a certain kind of reply, let that kind go out alone and keep reading the log. If you start finding mistakes again, take it back. That’s step four of [how we work](/how-it-works).",
      },
      {
        p: "Not sure which of the five apply to you? Working that out is the first thing we do in an [AI audit](/services/ai-consulting).",
      },
    ],
  },
  {
    slug: "ai-receptionist-cost-australia",
    title: "What does an AI receptionist cost in Australia?",
    summary: "Published prices run from about $50 to $500 a month. Here’s what moves the number, and when a person is still cheaper.",
    published: "2026-12-25",
    updated: "2026-12-25",
    service: { label: "Our AI voice receptionist", href: "/services/ai-voice-receptionist" },
    blocks: [
      {
        p: "Most small businesses will pay between $50 and $500 a month for an AI that answers the phone. That comes from price guides published in Australia in 2026. Nearly all of them are written by companies that sell one, so treat the figures as a rough guide and ask for a written quote.",
      },
      {
        p: "Ours is priced differently. You pay once: $249 for a demo, $1,999 to set up one line, or $10,000 for several, including GST. Call charges go to the phone provider.",
      },
      { h: "The going rates" },
      {
        table: {
          caption: "What AI receptionists and people cost to answer the phone in Australia, December 2026",
          head: ["", "Each month", "Set-up", "Watch for"],
          rows: [
            ["Set it up yourself", "About $49 to $99", "Often nothing", "Few minutes included on the cheapest plans"],
            [
              "Someone runs it for you",
              "About $149 to $497",
              "Nothing, or about $500 to $2,500",
              "About $2.50 to $3 a call over your limit",
            ],
            ["Pay as you go", "No monthly fee at one provider", "Ask", "Around 27.5 cents a minute"],
            [
              "[Humanloop](/services/ai-voice-receptionist)",
              "No monthly fee to us",
              "$1,999 for one line",
              "Call charges, paid to the phone provider",
            ],
            ["Human answering service", "From about $25 to $50, up to $800 or more", "Ask", "A charge for each call"],
            ["Your own receptionist", "About $5,200 to $6,800, with super and leave", "Hiring and training", "Lunch, holidays and 2am"],
          ],
        },
      },
      { h: "Pay monthly or pay once?" },
      {
        p: "A monthly service is the cheaper way to find out if you like it. You can stop, and someone else keeps it running. Over a couple of years it can cost more than paying once.",
      },
      {
        p: "Say you pay $299 a month. After seven months you’ve spent $2,093, about what we charge to set up one line. After that, the monthly bill keeps coming and ours doesn’t. You’d still pay for calls, and for any changes you want us to make later. If you’d only use it for a season, take the monthly one.",
      },
      {
        p: "Not sure which kind you need? Compare [an AI answering service, an AI receptionist and a person](/blog/ai-answering-service-vs-ai-receptionist).",
      },
      {
        p: "If you’re on the tools all day, read [AI receptionists for tradies](/blog/ai-receptionist-for-tradies). For nights and weekends, read [after-hours answering](/blog/after-hours-answering-service-australia).",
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
      {
        p: "Or take a plumber who misses three calls a week, about 13 a month. If one in five was a $250 job, that’s around $650 a month going to someone else. Again, made-up numbers. The sum is what matters.",
      },
      { h: "Costs people forget" },
      {
        list: [
          "Call charges and call forwarding, which your phone company may bill separately",
          "Connecting it to your job or booking system",
          "Changing what it says when your prices or hours change",
          "Someone’s time to read the summaries, above all in the first few weeks",
        ],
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
      {
        p: "Want it to ring people back as well? That’s a separate job, with its own rules. See [AI outbound calls](/services/ai-outbound-calls).",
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
    slug: "ai-ugc-ads-australia-rules",
    title: "Can you use AI people in your ads?",
    summary: "Yes, until one of them pretends to be a customer. How to use AI presenters without making a fake testimonial.",
    published: "2026-12-25",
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

/** Today in Brisbane, which has no daylight saving. */
const today = () => new Date(Date.now() + 10 * 3600_000).toISOString().slice(0, 10);

/** Articles that are out, newest first. Pages refresh every hour, so a new one appears on its date without a deploy. */
export const livePosts = () =>
  all
    .filter((p) => !p.published || p.published <= today())
    .map((p) => (p.published && p.published > p.updated ? { ...p, updated: p.published } : p))
    .sort((a, b) => (b.published ?? "").localeCompare(a.published ?? ""));

export const getPost = (slug: string) => livePosts().find((p) => p.slug === slug);

/**
 * What to read after an article: up to three on the same service, then others.
 * Each article starts from its own place in the list, so every one gets linked from a few more.
 */
export const readNext = (post: Post) => {
  const list = livePosts();
  const at = list.findIndex((p) => p.slug === post.slug);
  const ring = [...list.slice(at + 1), ...list.slice(0, at)];
  const same = ring.filter((p) => p.service?.href === post.service?.href).slice(0, 3);
  return [...same, ...ring.filter((p) => !same.includes(p))].slice(0, 6);
};

/** Up to four articles for a service page: the ones about it first, then any that link to it. */
export const postsAbout = (path: string, skip: string[] = []) => {
  const list = livePosts().filter((p) => !skip.some((s) => s.includes(`/blog/${p.slug})`)));
  const about = list.filter((p) => p.service?.href === path);
  const mention = list.filter((p) => !about.includes(p) && JSON.stringify(p.blocks).includes(`](${path})`));
  return [...about, ...mention].slice(0, 4);
};

/** False if the text links to an article that isn’t out yet. */
export const linksAreLive = (text: string) => (text.match(/\]\(\/blog\/[^)#]+/g) ?? []).every((m) => getPost(m.slice(8)));
export const postDate = (iso: string) =>
  new Intl.DateTimeFormat("en-AU", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
