import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SparklesPreview } from "@/app/components/code.demo";

/** The first screen. The typing, beam and sparkles are the original animation; the words and buttons sit around it. */
export function FirstScreen() {
  return (
    <section className="on-dark relative flex h-[calc(100svh-2.75rem)] min-h-[34rem] flex-col items-center overflow-hidden bg-black">
      <SparklesPreview title={["The agent does the work.", "You sign it off."]} />
      <div className="relative z-20 mt-auto flex w-full flex-col items-center gap-3 px-4 pb-6 sm:gap-5 sm:pb-9">
        <div className="flex w-full max-w-[24rem] gap-2.5 sm:w-auto sm:max-w-none sm:gap-3">
          <Link href="/contact" className="btn-sage min-h-[3.5rem] flex-1 whitespace-nowrap text-lg sm:px-9">
            Book a call
          </Link>
          <a
            href="#demo"
            className="btn min-h-[3.5rem] flex-1 whitespace-nowrap border border-white/40 bg-black/60 text-lg hover:bg-white/15 sm:px-9"
          >
            Try one now
          </a>
        </div>
        <Link
          href="/blog/project-buffet-ai-agents-autonomous-trading"
          className="group inline-flex min-h-[2.75rem] items-center gap-2 text-[0.9375rem] font-medium text-white/80 hover:text-white"
        >
          <span className="link">New research: can an AI agent earn a living?</span>
          <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
