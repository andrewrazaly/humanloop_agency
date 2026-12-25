import type { Run } from "@/lib/services/types";
import { cn } from "@/lib/utils";
import { PenTick } from "./pen";

/** A finished run: typed steps on black, the person's steps on sage. */
export function RunSheet({ example, className }: { example: Pick<Run, "steps">; className?: string }) {
  return (
    <ol className={cn("border-t border-white/20", className)}>
      {example.steps.map((s) => (
        <li
          key={s.time + s.text}
          className={cn(
            "grid grid-cols-[3.5rem_1fr_auto] items-center gap-x-4 px-4 py-3.5 sm:px-6",
            s.who === "you" ? "bg-sage text-black" : "border-b border-white/15 text-white/80",
          )}
        >
          <span className={cn("font-mono text-sm", s.who === "you" ? "text-black/70" : "text-white/60")}>{s.time}</span>
          <span className={cn("text-[1.0625rem] leading-snug", s.who === "you" && "font-semibold")}>
            <span className="sr-only">{s.who === "you" ? "A person: " : "The agent: "}</span>
            {s.text}
          </span>
          {s.who === "you" ? <PenTick className="h-7 w-8" /> : <span aria-hidden className="w-8" />}
        </li>
      ))}
    </ol>
  );
}
