/** Each one has a drawing in components/site/faq-pictures.tsx. */
export type FaqPictureId = "wait" | "rule" | "tools" | "chat" | "small" | "data" | "names";

export const faqs: { q: string; picture: FaqPictureId; a: string }[] = [
  {
    q: "Will it send things to my customers without me seeing them?",
    picture: "wait",
    a: "Not unless you tell it to. Every new workflow starts with a person approving each message. You can let a step run alone later, one step at a time, and take it back whenever you like.",
  },
  {
    q: "What happens when it gets something wrong?",
    picture: "rule",
    a: "You reject the draft and say why, and we turn that into a rule. If something wrong does get through, the log shows which step it came from and who approved it, so it can be fixed properly.",
  },
  {
    q: "Which tools does it work with?",
    picture: "tools",
    a: "Google Ads, Microsoft Ads, Facebook and LinkedIn ads, HubSpot, Mailchimp, ActiveCampaign, Gmail, Outlook, Shopify and WordPress are common. If your tool has an API we can usually connect it. We check before you pay for anything.",
  },
  {
    q: "Do I need to be technical?",
    picture: "chat",
    a: "No. You need to know how the job is done today. We’ll ask a lot of questions about it.",
  },
  {
    q: "Can we start with one small thing?",
    picture: "small",
    a: "Please do. One job that happens every week and annoys someone is the best place to start.",
  },
  {
    q: "Who owns my data?",
    picture: "data",
    a: "You do. Our software and methods stay ours, and your data stays yours. The detail is in our terms and privacy policy.",
  },
  {
    q: "Are you the same company as humanloop.com?",
    picture: "names",
    a: "No. We’re Humanloop Australia Pty Ltd, an independent consultancy in Brisbane, and we’re not affiliated with humanloop.com.",
  },
];
