"use client";

import Link from "next/link";
import { useState } from "react";
import { levels } from "@/lib/services/levels";
import { cn } from "@/lib/utils";
import { Bottle, Scene, type SceneName } from "./scenes";

const scenes: SceneName[] = ["kitchen", "beach", "gym", "ute", "trail"];
const colours = ["#f3ead8", "#8fd0e6", "#d9482b", "#f2a33c", "#7a6aa6", "#3f6f4d", "#f7c9b6"];

/** Quantities match lib/services/packages.ts. Change them there first. */
const kinds = [
  { id: "ai-ugc-video-ads", tab: "Video ads", unit: ["video", "videos"], counts: [1, 10, 60], rows: [1, 2, 6], shape: "aspect-[9/16]" },
  { id: "content-generation", tab: "Articles", unit: ["article", "articles"], counts: [1, 6, 24], rows: [1, 2, 4], shape: "aspect-[3/4]" },
  {
    id: "ai-product-photography",
    tab: "Product photos",
    unit: ["product", "products"],
    counts: [5, 50, 400],
    rows: [2, 7, 20],
    shape: "aspect-square",
  },
];

function Unit({ kind, n, count }: { kind: string; n: number; count: number }) {
  if (kind === "content-generation")
    return (
      <span className="flex h-full flex-col bg-white p-[12%]">
        <span className="h-[14%] w-4/5 bg-black" />
        <span className="mt-[14%] flex-1 bg-[repeating-linear-gradient(#0000_0_6%,#999_6%_10%,#0000_10%_14%)]" />
      </span>
    );
  const shot = scenes[n % scenes.length];
  if (count <= 10)
    return (
      <>
        <Scene name={shot} />
        <Bottle className="absolute bottom-[12%] left-1/2 h-[52%] -translate-x-1/2" />
      </>
    );
  return <span className="block h-full" style={{ backgroundColor: colours[(n * 3 + Math.floor(n / 7)) % colours.length] }} />;
}

export function PriceSlide() {
  const [index, setIndex] = useState(0);
  const kind = kinds[index];

  return (
    <div className="flex h-full flex-col gap-1.5 sm:gap-5 lg:gap-[clamp(0.75rem,3svh,1.75rem)]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-1 sm:gap-y-3">
        <h2 className="title-2">Three prices. Pay once.</h2>
        <div role="group" aria-label="Show what each price gets for" className="flex flex-wrap gap-x-6">
          {kinds.map((k, i) => (
            <button
              key={k.id}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                "min-h-[2.75rem] border-b-2 font-semibold transition-colors duration-150",
                i === index ? "border-white" : "border-transparent text-white/65 hover:text-white",
              )}
            >
              {k.tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid flex-1 border-white/20 lg:grid-cols-3 lg:border-t">
        {levels.map((l, i) => {
          const count = kind.counts[i];
          return (
            <div
              key={l.id}
              className={cn(
                "flex items-start justify-between gap-4 border-t border-white/20 py-2.5 sm:py-5 lg:flex-col lg:border-t-0 lg:px-8 lg:pb-0 lg:pt-6",
                i === 0 && "lg:pl-0",
                i > 0 && "lg:border-l",
                i === 2 && "lg:pr-0",
              )}
            >
              <div>
                <h3 className="font-semibold leading-snug lg:text-lg">
                  {l.name}
                  <span className="font-normal text-white/80 sm:hidden">
                    , {count === 400 ? "up to 400" : count} {kind.unit[count === 1 ? 0 : 1]}
                  </span>
                </h3>
                <p className="mt-0.5 font-display text-[1.75rem] sm:mt-1 sm:text-[2rem] font-semibold tabular-nums leading-none tracking-[-0.04em] lg:text-6xl">
                  ${l.price.toLocaleString("en-AU")}
                </p>
                <p className="mt-1 text-sm text-white/70 sm:mt-1.5 lg:text-base">once, including GST</p>
                <p className="mt-2 hidden font-semibold sm:block lg:mt-3 lg:text-xl">
                  {count === 400 ? "Up to 400" : count} {kind.unit[count === 1 ? 0 : 1]}
                </p>
              </div>
              <div
                key={kind.id}
                aria-hidden
                className="units"
                style={{ "--rows": kind.rows[i], "--g": count > 99 ? "2px" : count > 20 ? "4px" : "6px" } as React.CSSProperties}
              >
                {Array.from({ length: count }, (_, n) => (
                  <span
                    key={n}
                    className={cn(
                      "relative overflow-hidden",
                      count > 99 ? "rounded-[1px]" : count > 20 ? "rounded-[3px]" : "rounded-md",
                      kind.shape,
                    )}
                    style={{ "--d": `${Math.round((n / count) * 550)}ms` } as React.CSSProperties}
                  >
                    <Unit kind={kind.id} n={n} count={count} />
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-1 border-t border-white/20 pt-2.5 sm:pt-4">
        <p className="max-w-2xl text-[0.8125rem] leading-snug text-white/65 sm:text-sm sm:leading-relaxed">
          Software, ad spend, AI usage and call charges are extra.
        </p>
        <div className="flex items-center gap-x-6 max-sm:w-full max-sm:justify-between">
          <Link href="/pricing" className="link inline-flex min-h-[2.75rem] items-center font-semibold sm:text-lg">
            <span>
              All prices<span className="max-sm:hidden">, for every service</span>
            </span>
          </Link>
          <Link href="/contact" className="btn-sage whitespace-nowrap">
            Book a call
          </Link>
        </div>
      </div>
    </div>
  );
}
