import Link from "next/link";
import { SparklesPreview } from "@/app/components/code.demo";

/** The first screen. The typing, beam and sparkles are the original animation; the words and buttons sit around it. */
export function FirstScreen() {
  return (
    <section className="on-dark relative flex h-[calc(100svh-2.75rem)] min-h-[34rem] [@media(max-height:480px)]:min-h-[38rem] flex-col items-center overflow-hidden bg-black">
      <SparklesPreview keyline="AI & automation agency in Brisbane" title={["The agent does the work.", "You sign it off."]} />
      <div className="relative z-20 mt-auto flex w-full flex-col items-center gap-3 px-4 sm:gap-5">
        <div className="flex w-full max-w-[24rem] gap-2.5 sm:w-auto sm:max-w-none sm:gap-3">
          <Link href="/contact" className="btn-sage min-h-[3.5rem] flex-1 whitespace-nowrap text-lg max-[359px]:px-3 sm:px-9">
            Book a call
          </Link>
          <a
            href="#demo"
            className="btn min-h-[3.5rem] flex-1 whitespace-nowrap border border-white/40 bg-black/60 text-lg max-[359px]:px-3 hover:bg-white/15 sm:px-9"
          >
            Try one now
          </a>
        </div>
        <a href="#demo" data-cue className="hero-cue">
          Scroll
          <span aria-hidden />
        </a>
      </div>
    </section>
  );
}
