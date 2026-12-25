"use client";

import { useRef, useState } from "react";
import { PenRing, PenStrike } from "@/components/site/pen";
import { cn } from "@/lib/utils";
import { Agent, Move, Track } from "./story";

type Decision = "waiting" | "approved" | "stopped";

// How full each day already is: [top, height] in percent.
const week: { day: string; busy: [number, number][] }[] = [
  { day: "Mon", busy: [[0, 28], [33, 30], [68, 32]] },
  { day: "Tue", busy: [[0, 44], [49, 22], [76, 24]] },
  { day: "Wed", busy: [[0, 24], [29, 42], [76, 24]] },
  { day: "Thu", busy: [[0, 30], [62, 38]] },
  { day: "Fri", busy: [[0, 52], [57, 43]] },
]; // prettier-ignore

/** The visitor is the human in this loop: the agent does the work, then everything waits for their tap. */
export function FirstYes() {
  const [decision, setDecision] = useState<Decision>("waiting");
  const status = useRef<HTMLParagraphElement>(null);

  const decide = (d: Decision) => {
    setDecision(d);
    // The buttons disappear, so keep keyboard users in the same place.
    requestAnimationFrame(() => status.current?.focus({ preventScroll: true }));
  };

  return (
    <div className="grid h-full grid-cols-1 grid-rows-[auto_1fr] gap-y-4 max-sm:pb-9 lg:grid-cols-12 lg:grid-rows-1 lg:gap-x-10">
      <div className="lg:col-span-5 lg:self-end">
        <h2 className="title-2">This one’s waiting on you.</h2>
        <p className="lede mt-2 max-w-md opacity-85 sm:mt-4">The reply’s written. Nothing sends until you say so.</p>
      </div>

      <div className="flex min-h-0 flex-col gap-3 lg:col-span-7 lg:gap-5" style={{ "--D": "6s", "--N": 1 } as React.CSSProperties}>
        <Move
          as="div"
          id="fy-ask"
          at={6}
          lasts={7}
          from="transform:translateY(-1.5rem) scale(.9);opacity:0"
          className="w-fit max-w-[85%] rounded-3xl rounded-bl-md bg-white px-4 py-2.5 font-medium leading-snug text-black sm:text-xl lg:px-6 lg:py-4"
        >
          Hi, it’s Priya. Can we talk this week?
        </Move>

        <div
          role="img"
          aria-label="A full week in a calendar. The agent looks along it and finds a gap on Thursday at 10:30."
          className="relative grid min-h-[8rem] flex-1 grid-cols-5 gap-2 lg:gap-3"
        >
          {week.map(({ day, busy }) => (
            <div key={day} className="flex flex-col">
              <span className={cn("pb-1.5 text-sm font-semibold lg:text-lg", day === "Thu" ? "text-white" : "text-white/60")}>{day}</span>
              <div className="relative flex-1">
                {busy.map(([top, height]) => (
                  <span
                    key={top}
                    className="absolute inset-x-0 rounded-md bg-white/[0.13] lg:rounded-lg"
                    style={{ top: `${top}%`, height: `${height}%` }}
                  />
                ))}
                {day === "Thu" && (
                  <Move
                    as="div"
                    id="fy-slot"
                    at={50}
                    lasts={6}
                    from="transform:scale(.4);opacity:0"
                    className="absolute inset-x-0 top-[34%] h-[24%]"
                  >
                    <span
                      className={cn(
                        "flex h-full items-center justify-center rounded-md border-2 text-sm font-bold transition-all duration-500 sm:text-xl lg:rounded-lg lg:text-2xl",
                        decision === "waiting" && "border-dashed border-white",
                        decision === "approved" && "scale-110 border-sage bg-sage text-black",
                        decision === "stopped" && "opacity-0",
                      )}
                    >
                      10:30
                    </span>
                  </Move>
                )}
              </div>
            </div>
          ))}
          {/* The agent looking along the week */}
          <Track
            as="div"
            id="fy-look"
            className="absolute left-0 top-[42%] w-[20%]"
            stops={[
              [4, "left:0%;opacity:0"],
              [14, "left:0%;opacity:0"],
              [18, "left:0%;opacity:1", "ease-in-out"],
              [27, "left:20%;opacity:1", "ease-in-out"],
              [36, "left:40%;opacity:1", "ease-in-out"],
              [46, "left:60%;opacity:1"],
              [50, "left:60%;opacity:0"],
            ]}
          >
            <svg aria-hidden viewBox="0 0 100 100" className="mx-auto w-11 lg:w-20">
              <Agent x={50} y={50} r={46} onInk />
            </svg>
          </Track>
        </div>

        <Move
          as="div"
          id="fy-slip"
          at={58}
          lasts={14}
          from="transform:translateY(3rem) rotate(3deg);opacity:0"
          to="transform:none;opacity:1"
          className="on-light rounded-2xl bg-sage p-4 text-black lg:p-7"
        >
          <p className="relative w-fit text-[1.1875rem] font-medium leading-snug lg:text-[1.625rem]">
            Hi Priya, how’s 10:30 on Thursday?
            {decision === "stopped" && <PenStrike draw className="absolute inset-0 h-full w-full" />}
          </p>
          <div className="mt-3 flex min-h-[3.75rem] items-center justify-between gap-4 lg:mt-5">
            {decision === "waiting" ? (
              <>
                <button type="button" onClick={() => decide("approved")} className="press-me btn-black min-h-[3.75rem] flex-1 text-xl">
                  Approve
                </button>
                <button type="button" onClick={() => decide("stopped")} className="link min-h-[3rem] px-2 font-semibold">
                  Stop it
                </button>
              </>
            ) : (
              <>
                <p ref={status} tabIndex={-1} className="relative px-6 py-3 font-pen text-[2.25rem] leading-none outline-none">
                  {decision === "approved" ? "yes, send it" : "no, don’t send"}
                  {decision === "approved" && <PenRing draw className="absolute inset-0 h-full w-full" />}
                </p>
                <button type="button" onClick={() => setDecision("waiting")} className="link min-h-[2.75rem] font-semibold">
                  Again
                </button>
              </>
            )}
          </div>
        </Move>
      </div>
    </div>
  );
}
