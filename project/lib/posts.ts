export type PostBlock = { h: string } | { p: string } | { list: string[] };
export type Post = { slug: string; title: string; summary: string; updated: string; blocks: PostBlock[] };

export const posts: Post[] = [
  {
    slug: "project-buffet-ai-agents-autonomous-trading",
    title: "Project Buffet: can AI agents make money on their own?",
    summary: "The question is easy to ask and hard to test fairly. Here’s how we’d set up the experiment, and what would count as an answer.",
    updated: "2026-12-25",
    blocks: [
      { p: "Give an AI agent some money, a goal and an internet connection. Come back in 90 days. Is there more money?" },
      { p: "People ask us a version of this question a lot. It’s a good one, because it forces you to be exact about what “on their own” means. This article sets out how to test it properly. It describes an experiment, not results. If we publish numbers, we’ll publish the statements behind them too." },
      { h: "What makes it hard to test" },
      { p: "Most stories about money-making agents leave something out. Someone chose the market. Someone fixed the login when it broke. Someone quietly stopped the version that was losing." },
      { p: "Luck is the other problem. Run enough agents for a few months and one will look like a genius. One good run tells you very little." },
      { h: "The setup" },
      { list: [
        "A fixed amount of money that nobody can top up",
        "Several agents, each with one way to earn: writing, research, small online products",
        "The same rules and the same starting amount for each",
        "A comparison: the same money left in a savings account",
        "Every cost counted, including the AI usage and the hours people spend on it",
      ] },
      { h: "Where a person stays involved" },
      { p: "Some decisions shouldn’t be handed over, even in an experiment. A person approves anything that signs a contract, contacts a stranger, claims a fact in public or moves more than a set amount of money." },
      { p: "That makes the test less dramatic. It also makes it closer to how a sensible business would run one of these agents." },
      { h: "What would count as an answer" },
      { p: "Profit after all costs, compared with the savings account, across several runs. And a count of how many times a person had to step in, with the reason each time." },
      { p: "That second number is the one we care about. An agent that makes $100 and needs ten hours of rescuing hasn’t made any money. The useful question for most businesses isn’t whether an agent can work alone. It’s how little help it needs to do good work." },
    ],
  },
  {
    slug: "ai-agent-collaboration-multi-agent-orchestration",
    title: "One agent or several? How to decide",
    summary: "Splitting a job between agents can make it more reliable, or just harder to fix. A short guide to telling which.",
    updated: "2026-12-25",
    blocks: [
      { p: "It’s tempting to draw a diagram with eight agents talking to each other. It looks like a company. Before you build it, ask whether one agent with a good checklist would do." },
      { h: "Start with one" },
      { p: "One agent is easier to test, cheaper to run and simpler to fix. When something goes wrong there’s one place to look. For most small-business jobs, such as answering enquiries, checking ads or drafting an article, one is enough." },
      { h: "When to split the job" },
      { list: [
        "The steps need different access. The agent that reads customer emails shouldn’t be the one that can issue refunds.",
        "One step checks another. A second agent looking for mistakes catches more than asking the first to check itself.",
        "The steps can run at the same time, and waiting for them one by one is too slow.",
      ] },
      { p: "If none of those apply, splitting the job adds places for it to break." },
      { h: "The handover is where it goes wrong" },
      { p: "Agents fail at handovers the same way people do. Something gets assumed and not said. Write down exactly what one passes to the next, and stop the run if a piece is missing. A job that stops and asks is better than one that carries on with a guess." },
      { h: "Someone has to be in charge" },
      { p: "When two agents disagree, a person should decide, at least until you know which one tends to be right. Put that decision in front of someone who knows the business, show them both answers, and keep a record of what they chose. After a few weeks you’ll have a rule." },
    ],
  },
  {
    slug: "building-ethical-ai-responsible-automation-framework",
    title: "Where to put the person: five places an agent should stop",
    summary: "You don’t need to approve everything an AI agent does. You do need to approve these.",
    updated: "2026-12-25",
    blocks: [
      { p: "Approving every step of an automated job is slower than doing it yourself. Approving nothing is how you end up apologising to a customer. The skill is in choosing where the agent stops." },
      { p: "These are the five places we put a person first." },
      { h: "1. Before money moves" },
      { p: "Refunds, discounts, ad budgets, payments. You can set a limit later, such as refunds under $50 going through alone. Start with none." },
      { h: "2. Before it speaks for you in public" },
      { p: "Articles, posts, replies to reviews. A wrong fact with your name on it lasts longer than the time it saved." },
      { h: "3. Before something can’t be undone" },
      { p: "Deleting records, cancelling bookings, emailing a whole list. If there’s no undo button, a person should press the button." },
      { h: "4. When it’s about someone’s situation" },
      { p: "Health, legal trouble, money problems, a complaint from someone upset. An agent can sort these and bring them to the right person quickly. It shouldn’t be the one who answers." },
      { h: "5. When it isn’t sure" },
      { p: "Agents rarely say so unless you ask them to. Build in the question: is this like the examples you were given? If the answer is no, it stops." },
      { h: "Then loosen it" },
      { p: "Count how often you change what the agent wrote. If it’s been weeks since you edited a certain kind of reply, let that kind go out alone and keep reading the log. If you start finding mistakes again, take it back." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const postDate = (iso: string) => new Intl.DateTimeFormat("en-AU", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
