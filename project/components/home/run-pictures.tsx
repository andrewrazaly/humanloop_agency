import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export type Decision = "waiting" | "approved" | "stopped";
type Props = { decision: Decision };

const ease = "transition-all duration-500 ease-out";

/* ---------- A new enquiry: the week, with the two gaps the agent found ---------- */

// [day 0-4, start hour, end hour]
const busy: [number, number, number][] = [
  [0, 9, 10.5],
  [0, 11, 13],
  [0, 14, 17],
  [1, 9, 12],
  [1, 12.5, 14],
  [1, 14.5, 17],
  [2, 9, 11],
  [2, 11.5, 15],
  [2, 15.5, 17],
  [3, 9, 10.25],
  [3, 11.5, 13.75],
  [3, 15, 17],
  [4, 9, 12.5],
  [4, 13, 17],
];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const spot = (from: number, to: number) => ({ top: `${((from - 9) / 8) * 100}%`, height: `calc(${((to - from) / 8) * 100}% - 3px)` });

export function CalendarPicture({ decision }: Props) {
  return (
    <div
      role="img"
      aria-label="A full week in a calendar. The agent found two gaps on Thursday, at 10:30am and 2pm."
      className="flex h-full flex-col"
    >
      <div className="grid grid-cols-5 gap-2 pb-2 text-sm font-semibold sm:text-base lg:gap-3">
        {days.map((d) => (
          <span key={d} className={d === "Thu" ? "text-white" : "text-white/60"}>
            {d}
          </span>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-5 gap-2 lg:gap-3">
        {days.map((d, i) => (
          <div key={d} className="relative">
            {busy
              .filter((b) => b[0] === i)
              .map(([, a, b]) => (
                <span
                  key={a}
                  className={cn("absolute inset-x-0 rounded-md lg:rounded-lg", d === "Thu" ? "bg-white/25" : "bg-white/10")}
                  style={spot(a, b)}
                />
              ))}
            {d === "Thu" &&
              [
                { at: 10.25, to: 11.5, label: "10:30" },
                { at: 13.75, to: 15, label: "2:00" },
              ].map((s) => (
                <span
                  key={s.at}
                  className={cn(
                    "absolute inset-x-0 z-[1] flex items-center justify-center rounded border text-[0.6875rem] font-semibold leading-none sm:rounded-md sm:border-2 sm:text-lg lg:rounded-lg lg:text-xl",
                    ease,
                    decision === "waiting" && "border-dashed border-white bg-ink text-white",
                    decision === "approved" && "scale-x-110 border-white bg-white text-black",
                    decision === "stopped" && "border-transparent text-white/0",
                  )}
                  style={spot(s.at, s.to)}
                >
                  {s.label}
                  {decision === "approved" && <span className="ml-1.5 hidden font-medium sm:inline">held</span>}
                </span>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- An ad budget: two days drawn as fuel, and one piece that moves ---------- */

export function AdsPicture({ decision }: Props) {
  const moved = decision === "approved";
  return (
    <div
      role="img"
      aria-label="Emergency Plumbing runs out of money at 1:50pm while Bathroom Ideas spends all day with no calls. Approving moves $40 a day from one to the other."
      className="flex h-full flex-col justify-between"
    >
      <Fuel name="Emergency Plumbing" note={moved ? "$40 a day more" : "Out of money at 1:50pm"}>
        <span className="flex h-full w-[65%] items-center justify-around rounded-l-lg bg-white px-[3%] text-black">
          {[0, 1, 2, 3, 4].map((n) => (
            <Phone key={n} aria-hidden className="h-5 w-5 fill-current sm:h-8 sm:w-8" strokeWidth={0} />
          ))}
        </span>
        <span className={cn("relative h-full w-[35%] overflow-hidden rounded-r-lg border-2 border-l-0 border-white/70")}>
          <span className={cn("absolute inset-0 origin-left bg-white", ease, moved ? "scale-x-100" : "scale-x-0")} />
          <span
            className={cn(
              "absolute inset-0 flex items-center justify-center font-display text-xl font-semibold sm:text-4xl",
              ease,
              moved ? "text-black" : "text-white",
            )}
          >
            {moved ? "+$40" : "empty"}
          </span>
        </span>
      </Fuel>
      <Fuel name="Bathroom Ideas" note="$310 spent, nobody rang">
        <span className="h-full w-[65%] rounded-l-lg bg-white/25" />
        <span
          className={cn(
            "flex h-full w-[35%] items-center justify-center rounded-r-lg border-2 border-dashed font-display text-xl font-semibold sm:text-4xl",
            ease,
            moved ? "border-white/30 text-white/0" : "border-white bg-white/25 text-white",
          )}
        >
          $40
        </span>
      </Fuel>
      <div aria-hidden className="flex justify-between font-mono text-[0.8125rem] text-white/65">
        <span>6am</span>
        <span>noon</span>
        <span>6pm</span>
      </div>
    </div>
  );
}

function Fuel({ name, note, children }: { name: string; note: string; children: React.ReactNode }) {
  return (
    <div className="flex h-[41%] flex-col">
      <p className="flex justify-between gap-4 pb-1.5 text-sm font-semibold sm:text-base">
        {name}
        <span className="font-normal text-white/75">{note}</span>
      </p>
      <div className="flex min-h-0 flex-1">{children}</div>
    </div>
  );
}

/* ---------- A refund: the jacket that came up small, and the next size ---------- */

export function JacketPicture({ decision }: Props) {
  const done = decision === "approved";
  return (
    <div
      role="img"
      aria-label="A medium jacket that was too small, next to the large one that is in stock."
      className="flex h-full items-end justify-center gap-3 sm:gap-[6%]"
    >
      <figure className={cn("flex h-[70%] flex-col sm:h-[78%] items-center", ease, done && "-rotate-6 opacity-40")}>
        <Jacket size="M" className="min-h-0 flex-1" body="#8f9484" />
        <figcaption className="pt-2 text-sm text-white/75 sm:text-base">Too small</figcaption>
      </figure>
      <figure className="flex h-full flex-col items-center">
        <Jacket size="L" className={cn("min-h-0 flex-1", ease, done && "-translate-y-1")} body="#e0522f" />
        <figcaption className="pt-2 text-sm font-semibold sm:text-base">{done ? "Put aside for Marcus" : "In stock"}</figcaption>
      </figure>
    </div>
  );
}

function Jacket({ size, body, className }: { size: string; body: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 200" className={cn("h-full w-auto", className)}>
      {/* Sleeves, body, collar, zip, pockets */}
      <path d="M58 34 22 62 6 158l30 6 24-84zM142 34l36 28 16 96-30 6-24-84z" fill={body} />
      <path d="M58 34 22 62 6 158l30 6 24-84zM142 34l36 28 16 96-30 6-24-84z" fill="#000" opacity=".22" />
      <path d="M6 158l30 6-3 14-29-6zM194 158l-30 6 3 14 29-6z" fill="#23241f" />
      <path d="M58 32 82 20h36l24 12 4 156H54z" fill={body} />
      <path d="M54 176h92v12H54z" fill="#23241f" />
      <path d="M82 20c4 14 32 14 36 0l8 6c-6 24-46 24-52 0z" fill="#23241f" />
      <path d="M100 42v134" stroke="#23241f" strokeWidth="3" />
      <path d="M66 128l20-8v30H66zM134 128l-20-8v30h20z" fill="#000" opacity=".22" />
      <rect x="112" y="60" width="24" height="24" rx="4" fill="#fff" />
      <text x="124" y="78" textAnchor="middle" fontSize="17" fontWeight="700" fill="#000">
        {size}
      </text>
    </svg>
  );
}
