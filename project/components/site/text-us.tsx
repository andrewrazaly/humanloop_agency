"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** What people pick, and the opening line it writes for them. */
const jobs = [
  { label: "Missed calls", says: "We miss calls after hours." },
  { label: "Slow replies", says: "Enquiries sit in our inbox too long." },
  { label: "Quotes nobody chases", says: "We send quotes, then forget to follow them up." },
  { label: "Ads and videos", says: "We need ads and videos made for our products." },
  { label: "A new website", says: "We need a new website." },
  { label: "Typing things in twice", says: "We type the same details into two systems." },
  { label: "Monday reports", says: "Someone spends every Monday building reports." },
  { label: "Something else", says: "There’s a job I’d like off my plate." },
];

/** Pick a job and the phone writes the message. It opens in the visitor's own messages or email, and they press send. */
export function TextUs({ title, heading: Heading }: { title: string; heading: "h1" | "h2" }) {
  const [index, setIndex] = useState(0);
  const job = jobs[index];
  const message = `Hi. ${job.says} Can you give me a call?`;
  const body = encodeURIComponent(message.replace(/’/g, "'"));
  const text = `sms:${site.phoneHref.slice(4)}?&body=${body}`;
  const email = `mailto:${site.email}?subject=${encodeURIComponent(job.label)}&body=${body}`;

  return (
    <div className="wrap grid gap-x-16 overflow-hidden pb-16 pt-20 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:pb-0 lg:pt-24">
      <div className="lg:col-span-7">
        <Heading className="title-1">{title}</Heading>
        <p className="lede mt-5 max-w-md">Tap the job you’d like gone. We’ll write the text for you.</p>
        <div className="mt-7 flex max-w-2xl flex-wrap gap-2 sm:gap-2.5" role="group" aria-label="Choose a job">
          {jobs.map((j, i) => (
            <button
              key={j.label}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                "min-h-[2.75rem] rounded-full border-2 border-black px-4 font-semibold transition-colors duration-150 sm:min-h-[3.25rem] sm:px-5 sm:text-lg",
                i === index ? "bg-black text-white" : "hover:bg-black/10",
              )}
            >
              {j.label}
            </button>
          ))}
        </div>
      </div>

      {/* On a wide screen the phone stands on the bottom edge of the section. */}
      <div className="on-dark mx-auto mt-9 flex w-full max-w-[24rem] flex-col rounded-[3rem] bg-black p-3 text-white shadow-[0_0_60px_rgb(0_0_0/0.25)] lg:col-span-5 lg:row-span-2 lg:mt-0 lg:min-h-[38rem] lg:rounded-b-none lg:pb-0">
        <div className="flex flex-1 flex-col rounded-[2.35rem] bg-ink lg:rounded-b-none px-4 pb-6 pt-3">
          <span aria-hidden className="mx-auto h-6 w-24 rounded-full bg-black" />
          <p className="mt-4 border-b border-white/15 pb-3 text-center font-semibold">Humanloop</p>
          <div className="flex flex-1 flex-col gap-3 py-5 text-lg leading-snug">
            <p className="w-fit max-w-[85%] rounded-3xl rounded-bl-md bg-white/15 px-4 py-3">What’s one job you’d like off your plate?</p>
            <p
              key={index}
              aria-live="polite"
              className="text-pop w-fit max-w-[88%] self-end rounded-3xl rounded-br-md bg-sage px-4 py-3 text-black"
            >
              {message}
            </p>
            <p className="mx-auto mt-auto max-w-[17rem] pt-6 text-center text-[0.9375rem] text-white/75">
              Then we call, ask how it’s done now, and tell you if it’s worth automating.
            </p>
          </div>
          <a href={text} className="btn-sage min-h-[3.5rem] w-full text-lg">
            Text this to us
          </a>
          <a href={email} className="btn-line mt-2.5 min-h-[3.5rem] w-full text-lg">
            Email it instead
          </a>
          <p className="mt-3 text-center text-sm text-white/65">Opens on your device. You press send.</p>
        </div>
      </div>

      <address className="mt-12 not-italic lg:col-span-7 lg:mt-14 lg:pb-24">
        <span className="block text-lg">Or just call</span>
        <a href={site.phoneHref} className="title-2 mt-1 block w-fit decoration-2 underline-offset-8 hover:underline">
          {site.phone}
        </a>
        <p className="mt-4 text-lg">
          <a href={`mailto:${site.email}`} className="link inline-flex min-h-[2.75rem] items-center font-semibold">
            {site.email}
          </a>
          <span className="block">
            {site.address.street}, {site.address.city}
          </span>
        </p>
      </address>
    </div>
  );
}
