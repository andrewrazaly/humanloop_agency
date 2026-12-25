"use client";

import { useEffect, useRef, useState } from "react";
import { PenRing, PenStrike } from "@/components/site/pen";
import { demoRuns } from "@/lib/examples";
import { cn } from "@/lib/utils";
import { AdsPicture, CalendarPicture, JacketPicture, type Decision } from "./run-pictures";

const pictures = { enquiry: CalendarPicture, ads: AdsPicture, refund: JacketPicture };

/** The visitor is the human in this loop: the picture only changes once they decide. */
export function RunDemo() {
  const [index, setIndex] = useState(0);
  const [decision, setDecision] = useState<Decision>("waiting");
  const [full, setFull] = useState(false);
  const [shown, setShown] = useState(0);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const run = demoRuns[index];
  const Picture = pictures[run.id as keyof typeof pictures];

  const reset = (next = index) => {
    setIndex(next);
    setDecision("waiting");
    setFull(false);
    setShown(0);
  };

  // After approval the agent picks the job back up, one line at a time.
  useEffect(() => {
    if (decision !== "approved" || shown >= run.after.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setShown((n) => n + 1), reduce ? 0 : shown === 0 ? 800 : 400);
    return () => clearTimeout(t);
  }, [decision, shown, run.after.length]);

  const decide = (d: Decision) => {
    setDecision(d);
    // The buttons disappear, so keep keyboard users in the same place.
    requestAnimationFrame(() => statusRef.current?.focus({ preventScroll: true }));
  };

  const steps =
    decision === "waiting"
      ? run.log
      : decision === "stopped"
        ? [{ time: "", text: "Nothing sent. Draft kept so we can see what was wrong" }]
        : run.after.slice(0, shown);

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-1 sm:gap-y-2">
        <h2 className="title-2">This one’s waiting on you.</h2>
        <div className="flex flex-wrap gap-x-6" role="group" aria-label="Choose an example">
          {demoRuns.map((r, i) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={i === index}
              onClick={() => reset(i)}
              className={cn(
                "min-h-[2.75rem] border-b-2 font-semibold transition-colors duration-150",
                i === index ? "border-white text-white" : "border-transparent text-white/65 hover:text-white",
              )}
            >
              {r.tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-2.5 grid flex-1 grid-cols-1 gap-3 max-lg:grid-rows-[1fr_auto] sm:mt-4 sm:gap-4 lg:mt-7 lg:grid-cols-12 lg:gap-0">
        {/* The machine's side: what it found, drawn */}
        <div className="flex min-w-0 flex-col lg:col-span-8 lg:pr-16">
          <div key={run.id} className="relative min-h-[8.5rem] flex-1 sm:h-[22rem] sm:flex-none lg:h-auto lg:min-h-[14rem] lg:flex-1">
            <Picture decision={decision} />
          </div>
          <ol
            className="relative mt-2 grid gap-x-5 sm:mt-3 gap-y-1.5 font-mono text-[0.8125rem] leading-snug text-white/75 lg:mt-6 lg:min-h-[4.25rem] lg:grid-cols-4"
            aria-label="What the agent has done"
          >
            {steps.map((l, i) => (
              <li
                key={l.text}
                className={cn(
                  "relative gap-x-3 max-lg:flex lg:border-t-2 lg:border-beam lg:pt-3",
                  decision === "waiting" && (i < steps.length - 1 ? "max-lg:hidden" : "max-sm:hidden"),
                  decision === "stopped" && "lg:col-span-4",
                )}
              >
                <span aria-hidden className="absolute -top-[5px] left-0 hidden h-2 w-2 rounded-full bg-white lg:block" />
                {l.time && <span className="text-white/60 lg:block">{l.time}</span>}
                <span>{l.text}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* The human's side: a slip to sign */}
        <div className="on-light relative flex flex-col rounded-2xl bg-sage p-3.5 text-black sm:p-7 lg:col-span-4 lg:-ml-6 lg:rotate-[1.4deg] lg:shadow-[0_18px_50px_rgb(0_0_0/0.5)]">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="title-3 max-sm:text-xl">{run.sheet}</h3>
            {decision === "waiting" && (
              <button
                type="button"
                onClick={() => setFull((f) => !f)}
                className="link -my-3 min-h-[2.75rem] shrink-0 text-[0.9375rem] font-semibold"
              >
                {full ? "Shorter" : "Say more"}
              </button>
            )}
          </div>
          <div className="relative mt-1.5 sm:mt-3">
            <div
              className="space-y-1 text-[0.9375rem] leading-[1.42] sm:space-y-2.5 sm:text-base sm:leading-relaxed lg:text-[clamp(1rem,2.4svh,1.375rem)]"
              aria-live="polite"
            >
              {(full ? run.draft : run.shorter).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {decision === "stopped" && <PenStrike draw className="absolute inset-0 h-full w-full" />}
          </div>
          <div className="mt-auto flex min-h-[3.5rem] flex-col justify-end pt-2 sm:min-h-[4rem] sm:pt-4">
            {decision === "waiting" ? (
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => decide("approved")} className="btn-black flex-1 lg:min-h-[3.75rem] text-lg">
                  Approve
                </button>
                <button type="button" onClick={() => decide("stopped")} className="link min-h-[3rem] px-3 font-semibold">
                  Stop it
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                <p
                  ref={statusRef}
                  tabIndex={-1}
                  className="relative inline-block px-6 py-3 font-pen text-[2.25rem] leading-none outline-none"
                >
                  {decision === "approved" ? run.approved : "no, don’t send"}
                  {decision === "approved" && <PenRing draw className="absolute inset-0 h-full w-full" />}
                </p>
                <button type="button" onClick={() => reset()} className="link min-h-[2.75rem] font-semibold">
                  Run it again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <p className="mt-2 text-[0.8125rem] text-white/65 sm:mt-3 sm:text-sm lg:mt-4">Made-up examples. Nothing you press gets sent.</p>
    </div>
  );
}
