"use client";

import { useEffect, useRef, useState } from "react";
import { levels } from "@/lib/services/levels";
import { cn } from "@/lib/utils";

const WEEKS = 48;
const DAY = 7.6; // a 38-hour week over five days
const setup = levels[1].price;
const money = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 });

/** The visitor's own numbers, drawn as days off the calendar. We don't claim a saving. */
export function SumSlide() {
  const [hours, setHours] = useState(6);
  const touched = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const [rate, setRate] = useState(45);
  const days = Math.round((hours * WEEKS) / DAY);
  // If the setup only took half the job away, how long until it has paid for itself?
  const payback = Math.ceil(setup / ((hours * rate) / 2));

  // When the card lands, the hours slide up from one, so it's clear they move.
  useEffect(() => {
    const card = root.current?.closest("[data-slide]");
    if (!card) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const watch = new MutationObserver(() => {
      if (!card.hasAttribute("data-play")) return;
      watch.disconnect();
      if (touched.current || !card.closest("[data-on]")) return;
      let n = 1;
      setHours(n);
      timer = setInterval(() => {
        if (touched.current || ++n > 6) return clearInterval(timer);
        setHours(n);
      }, 220);
    });
    watch.observe(card, { attributes: true, attributeFilter: ["data-play"] });
    return () => {
      watch.disconnect();
      clearInterval(timer);
    };
  }, []);

  return (
    <div ref={root} className="grid h-full grid-cols-1 gap-x-14 gap-y-4 sm:gap-y-7 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-4 sm:gap-7 lg:col-span-5">
        <h2 className="title-2">What’s one job costing you?</h2>
        <div className="space-y-2 sm:space-y-5 lg:space-y-7">
          <Slider
            id="sum-hours"
            label="Hours a week"
            value={hours}
            min={1}
            max={38}
            step={1}
            onChange={(n) => {
              touched.current = true;
              setHours(n);
            }}
            display={`${hours}`}
          />
          <Slider
            id="sum-rate"
            label="Cost an hour"
            value={rate}
            min={25}
            max={200}
            step={5}
            onChange={setRate}
            display={money.format(rate)}
          />
        </div>
      </div>
      <div className="flex flex-col justify-between gap-3.5 sm:gap-5 lg:col-span-7">
        <output htmlFor="sum-hours sum-rate" className="block">
          <span
            className="block font-display font-semibold tabular-nums leading-[0.85] tracking-[-0.05em]"
            style={{ fontSize: "clamp(4.25rem, min(11.5vw, 19svh), 10.5rem)" }}
          >
            {money.format(hours * rate * WEEKS)}
          </span>
          <span className="lede mt-3 block sm:mt-4">
            a year. That’s <strong>{days} working days</strong> gone.
          </span>
        </output>
        <div>
          <div aria-hidden className="days">
            {Array.from({ length: WEEKS * 5 }, (_, i) => (
              <span
                key={i}
                className={cn("aspect-square rounded-[3px] transition-colors duration-200", i < days ? "bg-black" : "bg-black/15")}
              />
            ))}
          </div>
        </div>
        <p className="on-dark flex min-h-[3.75rem] items-center justify-between gap-4 rounded-2xl bg-black px-4 py-2 leading-snug text-white sm:px-6 sm:text-lg lg:max-w-[min(100%,88svh)]">
          {payback > WEEKS ? (
            <span className="font-semibold">This one may not be worth automating. We’d tell you that.</span>
          ) : (
            <>
              <span className="text-balance text-[0.9375rem] sm:text-lg">Halve it, and a {money.format(setup)} setup is paid off in</span>
              <span className="shrink-0 font-display text-[1.75rem] font-semibold tabular-nums leading-none tracking-tight sm:text-4xl">
                {payback} {payback === 1 ? "week" : "weeks"}
              </span>
            </>
          )}
        </p>
        <p className="-mt-2 text-[0.8125rem] leading-snug sm:-mt-3 sm:text-sm">One square is one working day. Excludes running costs.</p>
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
