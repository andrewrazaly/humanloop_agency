"use client";

import { useState } from "react";
import Link from "next/link";
import { plans } from "@/lib/pricing";
import { cn } from "@/lib/utils";

const fmt = new Intl.NumberFormat("en-AU");

export function PricingTable() {
  const [yearly, setYearly] = useState(false);
  return (
    <div>
      <div role="group" aria-label="Billing period" className="flex gap-7">
        {[
          { label: "Pay monthly", value: false },
          { label: "Pay yearly", value: true },
        ].map((o) => (
          <button
            key={o.label}
            type="button"
            aria-pressed={yearly === o.value}
            onClick={() => setYearly(o.value)}
            className={cn(
              "min-h-[2.75rem] border-b-2 text-base font-semibold transition-colors duration-150",
              yearly === o.value ? "border-sage text-white" : "border-transparent text-white/60 hover:text-white",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid border-y border-white/20 lg:grid-cols-3 lg:divide-x lg:divide-white/20">
        {plans.map((p, i) => (
          <div key={p.id} className={cn("flex flex-col border-white/20 py-9 lg:border-t-0 lg:px-9", i > 0 && "border-t", i === 0 && "lg:pl-0", i === plans.length - 1 && "lg:pr-0")}>
            <h3 className="title-3">{p.name}</h3>
            <p className="mt-1 text-base text-white/70">{p.who}</p>
            <p className="mt-7 flex items-baseline gap-2">
              <span className="font-display text-6xl font-semibold tabular-nums tracking-[-0.04em]">${fmt.format(yearly ? p.yearly : p.monthly)}</span>
              <span className="text-white/70">a {yearly ? "year" : "month"}</span>
            </p>
            <p className="mt-2 min-h-[1.5rem] text-base text-sage" aria-live="polite">
              {yearly && `$${fmt.format(p.monthly * 12 - p.yearly)} less than paying monthly`}
            </p>
            <ul className="mb-9 mt-6 text-[1.0625rem] text-white/80">
              {p.features.map((f) => (
                <li key={f} className="border-t border-white/10 py-2.5">
                  {f}
                </li>
              ))}
            </ul>
            <Link href={`/contact?plan=${p.id}`} className={cn("mt-auto self-start", i === 1 ? "btn-sage" : "btn-line")}>
              {p.id === "enterprise" ? "Talk about Enterprise" : `Start with ${p.name}`}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
