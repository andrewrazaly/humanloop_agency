"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const WEEKS = 48;
const DAY = 7.6; // a 38-hour week over five days
const money = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 });

/** The visitor's own numbers, drawn as days off the calendar. We don't claim a saving. */
export function SumSlide() {
  const [hours, setHours] = useState(6);
  const [rate, setRate] = useState(45);
  const days = Math.round((hours * WEEKS) / DAY);

  return (
    <div className="grid h-full grid-cols-1 gap-x-14 gap-y-4 sm:gap-y-7 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-4 sm:gap-7 lg:col-span-5">
        <h2 className="title-2">What’s one job costing you?</h2>
        <div className="space-y-2 sm:space-y-5 lg:space-y-7">
          <Slider
            id="sum-hours"
            label="Hours a week it takes"
            value={hours}
            min={1}
            max={38}
            step={1}
            onChange={setHours}
            display={`${hours}`}
          />
          <Slider
            id="sum-rate"
            label="What that person costs an hour"
            value={rate}
            min={25}
            max={200}
            step={5}
            onChange={setRate}
            display={money.format(rate)}
          />
        </div>
      </div>
      <div className="flex flex-col justify-between gap-4 sm:gap-6 lg:col-span-7">
        <output htmlFor="sum-hours sum-rate" className="block">
          <span
            className="block font-display font-semibold tabular-nums leading-[0.85] tracking-[-0.05em]"
            style={{ fontSize: "clamp(4.25rem, min(11.5vw, 19svh), 10.5rem)" }}
          >
            {money.format(hours * rate * WEEKS)}
          </span>
          <span className="lede mt-3 block sm:mt-4">
            a year, and <strong>{days} full working days</strong> of someone’s time.
          </span>
        </output>
        <div>
          <div
            aria-hidden
            className="grid grid-flow-col grid-rows-[repeat(8,minmax(0,1fr))] gap-[3px] sm:grid-rows-10 lg:max-w-[min(100%,88svh)] lg:gap-[5px]"
          >
            {Array.from({ length: WEEKS * 5 }, (_, i) => (
              <span
                key={i}
                className={cn("aspect-square rounded-[3px] transition-colors duration-200", i < days ? "bg-black" : "bg-black/15")}
              />
            ))}
          </div>
          <p className="mt-2 text-[0.8125rem] sm:mt-3 sm:text-sm">Each square is a working day. A 48-week year has 240.</p>
        </div>
      </div>
    </div>
  );
}

type SliderProps = {
  id: string;
  label: string;
  display: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
};

function Slider({ id, label, display, value, onChange, ...range }: SliderProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="sm:text-lg">
          {label}
        </label>
        <span className="font-display text-2xl font-semibold tabular-nums sm:text-3xl">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        className="sum-range sm:mt-1"
        {...range}
      />
    </div>
  );
}
