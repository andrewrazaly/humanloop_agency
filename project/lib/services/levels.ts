/** The three one-off prices. Every service has its own version of each, below. */
export const levels = [
  { id: "try", name: "Try it", price: 249, about: "One small piece, done properly, so you can see if it’s useful." },
  { id: "setup", name: "Set it up", price: 1999, about: "One job working in your business, tested and handed over." },
  { id: "full", name: "Build it out", price: 10000, about: "The whole job, connected to your systems, with your team trained." },
] as const;

/** Paid straight to the provider, so never part of our price. */
export const notIncluded =
  "One-off prices in Australian dollars, including GST. Software, ad spend, AI usage and call charges are paid to those providers and aren’t included.";
