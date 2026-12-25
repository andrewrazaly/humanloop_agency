export const process = [
  {
    title: "Map",
    short: "We sit with the person who does the job and write down every step, odd ones included.",
    long: "We sit with the person who does the job today and write down every step, including the ones that only happen on the last Friday of the month. Then we mark which steps an agent could do, which need a person, and which could just stop.",
    you: "An hour or so with whoever does the job now",
    get: "A written map of the job and a fixed price",
  },
  {
    title: "Build",
    short: "The agent is set up in the tools you already use, with access to that job and nothing else.",
    long: "We build the agent inside the tools you already use and give it access to what the job needs and nothing else. Before it goes near a customer, it runs on past work where you already know the right answer.",
    you: "Logins, and a few examples of the job done well",
    get: "A working agent and its results on your past work",
  },
  {
    title: "Run beside you",
    short: "It drafts and your team approves. Each correction becomes a rule it follows next time.",
    long: "The agent starts on real work, but nothing leaves the building without a yes. Your team approves, edits or rejects each piece. When they correct something, we turn it into a rule so it isn’t wrong the same way twice.",
    you: "Quick decisions, and blunt feedback",
    get: "The job done daily, with a log of every decision",
  },
  {
    title: "Let\u00a0go, a\u00a0bit",
    short: "When approving gets boring, you choose which steps can run alone. You can always take them back.",
    long: "When approving a step has become boring, that’s the sign it can run alone. You choose which steps, one at a time. The rest keep asking. If the business changes, turn approvals back on and go round again.",
    you: "The call on what runs alone",
    get: "Less to approve each month, and a short report on what ran",
  },
];

export const control = [
  { level: "Draft only", agent: "Prepares the work and leaves it in a folder.", you: "Do the sending, posting or changing yourself.", good: "The first weeks, and anything legal or medical" },
  { level: "Ask first", agent: "Prepares the work and waits.", you: "Approve, edit or stop each one.", good: "Replies to customers, budgets, refunds" },
  { level: "Run and report", agent: "Does the work inside limits you set, and logs it.", you: "Read the report. Look into anything odd.", good: "Sorting, reminders, data entry, updates" },
];
