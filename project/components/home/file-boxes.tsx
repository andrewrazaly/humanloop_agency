import Link from "next/link";
import { Rich } from "@/components/site/rich";
import { serviceGroups, services } from "@/lib/services";
import { cn } from "@/lib/utils";

/**
 * Every service as a folder, standing in the box it belongs to. The boxes line
 * up along the bottom, so the fuller ones stand taller. Sideways on a phone.
 */
export function FileBoxes() {
  return (
    <section className="mx-auto max-w-[100rem] pt-28 lg:pt-40">
      <div data-last>
        <h2 className="title-2 px-4 sm:px-6 lg:px-[clamp(2rem,3.6vw,3.75rem)]">{services.length} jobs. Pull out a file.</h2>
        <ul className="mt-6 flex snap-x snap-mandatory scroll-px-4 items-end gap-4 overflow-x-auto px-4 pb-4 pt-2 sm:scroll-px-6 sm:px-6 lg:mt-[clamp(1rem,4.5svh,3rem)] lg:grid lg:grid-cols-5 lg:gap-3 lg:overflow-visible xl:gap-5">
          {serviceGroups.map((g) => (
            <li key={g.id} className="w-[17.5rem] shrink-0 snap-start lg:w-auto">
              <ul className="px-2">
                {g.services.map((s, i) => (
                  <li key={s.slug} className="relative" style={{ zIndex: i }}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="file on-light group block text-black"
                      style={{ "--at": i % 3 } as React.CSSProperties}
                    >
                      <span aria-hidden className={cn("file-tab", i % 2 ? "bg-[#dfe1d3]" : "bg-paper")} />
                      <span
                        className={cn(
                          "file-sheet flex items-start rounded-t-lg px-3.5 pt-2 text-[0.9375rem] font-semibold leading-tight lg:px-2.5 lg:pt-1.5 lg:text-sm lg:leading-tight xl:px-3.5 xl:pt-2 xl:text-base xl:leading-tight",
                          i % 2 ? "bg-[#dfe1d3]" : "bg-paper",
                        )}
                      >
                        {s.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={`/services#${g.id}`}
                className="relative z-10 flex h-28 flex-col justify-between rounded-b-2xl rounded-t-md border border-white/20 bg-ink p-4 transition-colors duration-150 hover:bg-[#23241f] lg:h-[clamp(6.5rem,17svh,10rem)] lg:p-4 xl:p-5"
              >
                <span
                  aria-hidden
                  className="mx-auto h-5 w-16 rounded-full bg-black shadow-[inset_0_2px_6px_#000,0_1px_0_rgb(255_255_255/0.2)]"
                />
                <span className="font-display text-2xl font-semibold leading-none tracking-tight lg:text-xl lg:leading-none xl:text-2xl xl:leading-none">
                  {g.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p className="lede mx-auto max-w-[44rem] px-4 pt-12 text-center text-white/75 sm:px-6 lg:pt-16">
        <Rich text="Run a [law firm](/industries/law-firms) or an [online store](/industries/online-stores)? Start there. Not sure what to hand over? We’ll [rank the jobs for you](/services/ai-consulting). Only here about the phones? See [what an AI receptionist costs](/blog/ai-receptionist-cost-australia)." />
      </p>
    </section>
  );
}
