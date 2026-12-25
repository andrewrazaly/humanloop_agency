"use client";

import { useState } from "react";

const WEEKS = 48;
const money = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 });

/** The visitor's own numbers. We don't claim a saving. */
export function CostSum() {
  const [hours, setHours] = useState(6);
  const [rate, setRate] = useState(45);
  const total = hours * rate * WEEKS;

  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
      <div className="space-y-9 lg:col-span-5">
        <Slider id="sum-hours" label="Hours a week it takes" value={hours} min={1} max={40} step={1} onChange={setHours} display={`${hours} ${hours === 1 ? "hour" : "hours"}`} />
        <Slider id="sum-rate" label="What an hour of that person costs" value={rate} min={25} max={200} step={5} onChange={setRate} display={money.format(rate)} />
      </div>
      <div className="lg:col-span-7">
        <output htmlFor="sum-hours sum-rate" className="block font-display font-semibold tabular-nums leading-[0.85] tracking-[-0.05em]" style={{ fontSize: "clamp(4.5rem, 13vw, 11.5rem)" }}>
          {money.format(total)}
        </output>
        <p className="lede mt-5 max-w-xl">
          a year, over {WEEKS} working weeks. That&rsquo;s what the job costs you now. If automating it won&rsquo;t come in well under, we&rsquo;ll tell you to leave it alone.
        </p>
      </div>
    </div>
  );
}

function Slider({ id, label, display, value, onChange, ...range }: { id: string; label: string; display: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-base">
          {label}
        </label>
        <span className="whitespace-nowrap font-display text-2xl font-semibold tabular-nums">{display}</span>
      </div>
      <input id={id} type="range" value={value} aria-valuetext={display} onChange={(e) => onChange(Number(e.target.value))} className="sum-range mt-3" {...range} />
    </div>
  );
}
