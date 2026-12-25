"use client";

import { faqs } from "@/lib/faqs";
import { FaqPicture } from "./faq-pictures";

/**
 * Every answer has a drawing. On a wide screen the open one fills the card on
 * the right; on a phone it opens under its question. Works without JavaScript.
 */
export function Faq() {
  // On a wide screen one answer always stays open, or the card would be empty.
  const keepOpen = (e: React.MouseEvent<HTMLElement>) => {
    const item = e.currentTarget.parentElement as HTMLDetailsElement;
    if (item.open && window.matchMedia("(min-width: 1024px)").matches) e.preventDefault();
  };
  return (
    <section className="wrap py-20 lg:py-28">
      <div className="faq relative lg:min-h-[42rem] lg:pr-[calc(56%+3.5rem)]">
        <h2 className="title-2">Fair questions</h2>
        <div className="mt-8 lg:mt-10">
          {faqs.map((f, i) => (
            <details key={f.q} {...{ name: "fair-questions" }} open={i === 0} className="group border-t border-white/20 last:border-b">
              <summary
                onClick={keepOpen}
                className="flex min-h-[4rem] cursor-pointer list-none items-center justify-between gap-5 py-3.5 font-display text-xl font-semibold leading-snug tracking-tight text-white/70 transition-colors duration-150 hover:text-white group-open:text-white lg:group-open:cursor-default [&::-webkit-details-marker]:hidden"
              >
                {f.q}
                <span
                  aria-hidden
                  className="h-3 w-3 shrink-0 rounded-full border-2 border-white/50 transition-colors duration-150 group-open:border-sage group-open:bg-sage"
                />
              </summary>
              <div className="faq-card on-light mb-5 flex flex-col overflow-hidden rounded-[1.25rem] bg-paper text-black lg:absolute lg:inset-y-0 lg:right-0 lg:mb-0 lg:w-[56%] lg:rounded-[1.75rem]">
                <div className="relative h-[16.5rem] sm:h-[22rem] lg:h-auto lg:min-h-0 lg:flex-1">
                  <FaqPicture id={f.picture} />
                </div>
                <p className="lede border-t border-black/15 p-5 sm:p-7 lg:min-h-[10.5rem] lg:px-10 lg:py-8">{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
