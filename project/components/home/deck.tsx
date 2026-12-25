"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type Tone = "ink" | "paper" | "sage";
export type SlideDef = { id: string; tab: string; tone: Tone; node: React.ReactNode };

const tones: Record<Tone, string> = {
  ink: "bg-ink text-white on-dark",
  paper: "bg-paper text-black on-light",
  sage: "bg-sage text-black on-light",
};

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * A pile of job folders. Each one slides up, lands a little crooked and
 * straightens, and its tab stays in view so you can go back to it.
 *
 * Without JavaScript, or with reduced motion, it's a plain column of cards.
 */
export function Deck({ slides }: { slides: SlideDef[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const deck = ref.current;
    if (!deck) return;
    const marks = Array.from(deck.querySelectorAll<HTMLElement>("[data-mark]"));
    const cards = Array.from(deck.querySelectorAll<HTMLElement>("[data-slide]"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pins: number[] = [];
    let frame = 0;

    const draw = () => {
      frame = 0;
      const vh = window.innerHeight;
      const arrived = marks.map((m, i) => clamp(1 - (m.getBoundingClientRect().top - pins[i]) / (vh * 0.85)));
      cards.forEach((card, i) => {
        const out = arrived[i + 1] ?? 0;
        card.style.setProperty("--in", arrived[i].toFixed(3));
        card.style.setProperty("--out", out.toFixed(3));
        if (arrived[i] > 0.55) card.dataset.seen = "";
        card.toggleAttribute("data-covered", out === 1);
        card.toggleAttribute("data-live", arrived[i] > 0.4 && out < 0.9);
      });
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const basePin = () => parseFloat(getComputedStyle(deck).getPropertyValue("--pin")) * 16;

    // A card taller than the window pins once its last line is showing, not its first.
    const measure = () => {
      const on = !motion.matches;
      deck.toggleAttribute("data-on", on);
      const pin = basePin();
      pins = cards.map((card) => (on ? Math.min(pin, window.innerHeight - card.offsetHeight - 10) : pin));
      cards.forEach((card, i) => {
        card.style.setProperty("top", on ? `${pins[i]}px` : "");
        card.style.setProperty("--level", `${pin - pins[i]}px`);
      });
      request();
    };

    // Moving to a card with the keyboard brings that card to the top of the pile.
    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      const i = cards.findIndex((c) => c.contains(el));
      if (i < 0 || !deck.hasAttribute("data-on") || !el.matches(":focus-visible")) return;
      const covered = cards[i].hasAttribute("data-covered");
      if (covered && el.closest("[data-tab]")) return; // Its tab is still showing.
      const pinned = window.scrollY + marks[i].getBoundingClientRect().top - pins[i];
      const elTop = el.getBoundingClientRect().top - cards[i].getBoundingClientRect().top + pins[i];
      const top = pinned - Math.max(0, basePin() - elTop);
      if (Math.abs(top - window.scrollY) > 4) window.scrollTo({ top, behavior: "instant" });
    };

    const ro = new ResizeObserver(measure);
    cards.forEach((c) => ro.observe(c));
    measure();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    deck.addEventListener("focusin", onFocus);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
      deck.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <div ref={ref} className="deck" style={{ "--n": slides.length } as React.CSSProperties}>
      {slides.map((s, i) => (
        <div key={s.id} className="contents">
          <div id={s.id} data-mark className="deck-mark" />
          <section data-slide className="slide" style={{ "--i": i, "--tilt": i % 2 ? "-2.2deg" : "2.2deg" } as React.CSSProperties}>
            <div className="slide-sheet">
              <a href={`#${s.id}`} data-tab className={cn("slide-tab", tones[s.tone])}>
                <span aria-hidden className="sm:hidden">
                  {i + 1}
                </span>
                <span className="sr-only sm:not-sr-only">{s.tab}</span>
              </a>
              <div className={cn("slide-body", tones[s.tone])}>
                <div className="slide-inner">{s.node}</div>
              </div>
            </div>
          </section>
        </div>
      ))}
    </div>
  );
}
