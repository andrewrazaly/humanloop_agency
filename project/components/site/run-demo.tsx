"use client";

import { useEffect, useRef, useState } from "react";
import { demoRuns } from "@/lib/examples";
import { cn } from "@/lib/utils";
import { PenRing, PenStrike } from "./pen";

type Decision = "waiting" | "approved" | "stopped";

/** The visitor is the human in this loop: nothing happens until they decide. */
export function RunDemo() {
  const [index, setIndex] = useState(0);
  const [decision, setDecision] = useState<Decision>("waiting");
  const [short, setShort] = useState(false);
  const [shown, setShown] = useState(0);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const run = demoRuns[index];

  const reset = (next = index) => {
    setIndex(next);
    setDecision("waiting");
    setShort(false);
    setShown(0);
  };

  // After approval the agent picks the job back up, one line at a time.
  useEffect(() => {
    if (decision !== "approved" || shown >= run.after.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setShown((n) => n + 1), reduce ? 0 : shown === 0 ? 900 : 450);
    return () => clearTimeout(t);
  }, [decision, shown, run.after.length]);

  const decide = (d: Decision) => {
    setDecision(d);
    // The buttons disappear, so keep keyboard users in the same place.
    requestAnimationFrame(() => statusRef.current?.focus({ preventScroll: true }));
  };

  const draft = short ? run.shorter : run.draft;

  return (
    <div>
      <div className="flex flex-wrap gap-x-7 gap-y-1" role="group" aria-label="Choose an example">
        {demoRuns.map((r, i) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={i === index}
            onClick={() => reset(i)}
            className={cn(
              "min-h-[2.75rem] border-b-2 text-base font-semibold transition-colors duration-150",
              i === index ? "border-sage text-white" : "border-transparent text-white/60 hover:text-white",
            )}
          >
            {r.tab}
          </button>
        ))}
      </div>

      <div className="mt-6 grid lg:grid-cols-12">
        {/* The machine's side */}
        <div className="border-t border-white/20 py-7 lg:col-span-5 lg:min-h-[31rem] lg:py-9 lg:pr-6">
          <p className="text-base font-semibold text-white">The agent</p>
          <ol className="relative mt-6 space-y-4 font-mono text-[0.9375rem] leading-snug text-white/75">
            <span aria-hidden className="absolute bottom-2 left-[4.5px] top-2 w-0.5 bg-gradient-to-b from-beam/0 via-beam to-beam" />
            {run.log.map((l) => (
              <LogLine key={l.text} {...l} />
            ))}
            <li className="relative grid grid-cols-[11px_1fr] items-start gap-x-4">
              <span
                aria-hidden
                className={cn(
                  "relative mt-[5px] h-[11px] w-[11px] rounded-full transition-colors duration-300",
                  "bg-sage",
                )}
              />
              <span className="text-sage">
                {decision === "waiting" && "Stopped. Waiting for a person"}
                {decision === "approved" && "Approved by you"}
                {decision === "stopped" && "Stopped by you"}
              </span>
              {/* The thread crosses over to the sheet. */}
              <span
                aria-hidden
                className="absolute left-[11px] right-0 top-[10px] lg:-right-6 -z-0 hidden h-px bg-gradient-to-r from-sage/0 from-60% to-sage lg:block"
              />
            </li>
            {decision === "approved" && run.after.slice(0, shown).map((l) => <LogLine key={l.text} {...l} />)}
            {decision === "stopped" && <LogLine time="" text="Nothing sent. Draft kept so we can see what was wrong" />}
          </ol>
        </div>

        {/* The human's side */}
        <div className="on-light relative bg-sage px-5 py-7 text-black sm:px-9 sm:py-9 lg:col-span-7">
          <p className="text-base font-semibold">You</p>
          <div className="relative mt-5">
            <h3 className="title-3">{run.sheet}</h3>
            <div className="mt-4 max-w-[34rem] space-y-3.5 text-[1.0625rem] leading-relaxed" aria-live="polite">
              {draft.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {decision === "stopped" && <PenStrike draw className="absolute -inset-x-2 inset-y-0 h-full w-[calc(100%+1rem)] max-w-[36rem]" />}
          </div>

          <div className="mt-8 flex min-h-[7.5rem] flex-col justify-end">
            {decision === "waiting" ? (
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={() => decide("approved")} className="btn-black">
                  Approve
                </button>
                <button type="button" onClick={() => setShort((s) => !s)} className="btn-line">
                  {short ? "Use the longer one" : "Make it shorter"}
                </button>
                <button
                  type="button"
                  onClick={() => decide("stopped")}
                  className="link min-h-[3rem] px-3 text-base font-semibold"
                >
                  Stop it
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                <p ref={statusRef} tabIndex={-1} className="relative inline-block px-7 py-3 font-pen text-[2.5rem] leading-none outline-none">
                  {decision === "approved" ? run.approved : "no, don’t send"}
                  {decision === "approved" && <PenRing draw className="absolute inset-0 h-full w-full" />}
                </p>
                <button type="button" onClick={() => reset()} className="link min-h-[2.75rem] text-base font-semibold">
                  Run it again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-white/60">These are made-up examples. Nothing you press here goes anywhere.</p>
    </div>
  );
}

function LogLine({ time, text }: { time: string; text: string }) {
  return (
    <li className="grid grid-cols-[11px_1fr] items-start gap-x-4">
      <span aria-hidden className="relative ml-[2px] mt-[7px] h-[7px] w-[7px] rounded-full bg-white" />
      <span>
        {time && <span className="mr-3 text-white/60">{time}</span>}
        {text}
      </span>
    </li>
  );
}
