"use client";

import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { snapScroll } from "./snap";

export type Tone = "ink" | "paper" | "sage";
/** `nav` is the item the top menu lights up while this card is showing. Its tone tints the glass. */
export type SlideDef = { id: string; tab: string; nav?: string; tone: Tone; node: React.ReactNode };

const tones: Record<Tone, string> = {
  ink: "bg-ink text-white on-dark",
  paper: "bg-paper text-black on-light",
  sage: "bg-sage text-black on-light",
};

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * A pile of job folders. Each one slides up, lands a little crooked and
 * straightens, and its tab stays in view so you can go back to it.
 * Scrolling always comes to rest on a whole card: see snap.ts.
 *
 * Without JavaScript, or with reduced motion, it's a plain column of cards.
 */
export function Deck({ slides }: { slides: SlideDef[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const deck = ref.current;
    if (!deck) return;
    const first = document.querySelector<HTMLElement>("[data-first]");
    const last = document.querySelector<HTMLElement>("[data-last]");
    const probe = deck.querySelector<HTMLElement>("[data-probe]")!;
    const marks = Array.from(deck.querySelectorAll<HTMLElement>("[data-mark]"));
    const cards = Array.from(deck.querySelectorAll<HTMLElement>("[data-slide]"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const parts = cards.map((card, i) => ({
      sheet: card.querySelector<HTMLElement>(".slide-sheet")!,
      shade: card.querySelector<HTMLElement>(".slide-shade")!,
      inner: card.querySelector<HTMLElement>(".slide-inner")!,
      tilt: i % 2 ? -2.2 : 2.2,
      was: "",
    }));
    let pins: number[] = [];
    let rests: number[][] = [];
    let frame = 0;
    let lit: HTMLElement | undefined;

    const light = (card: HTMLElement | undefined) => {
      if (card === lit) return;
      lit = card;
      window.dispatchEvent(new CustomEvent("deck:nav", { detail: card && { nav: card.dataset.nav, tone: card.dataset.tone } }));
    };

    const draw = () => {
      frame = 0;
      const vh = window.innerHeight;
      const arrived = marks.map((m, i) => clamp(1 - (m.getBoundingClientRect().top - pins[i]) / (vh * 0.85)));
      let top = -1;
      cards.forEach((card, i) => {
        const out = arrived[i + 1] ?? 0;
        const { sheet, shade, inner, tilt, was } = parts[i];
        const now = `${arrived[i].toFixed(4)} ${out.toFixed(4)}`;
        if (now === was) return; // Only the card that's landing and the one it covers ever change.
        parts[i].was = now;
        const turning = arrived[i] > 0 && arrived[i] < 1;
        sheet.style.transform = arrived[i] < 1 ? `rotate(${(1 - arrived[i]) * tilt}deg)` : "";
        shade.style.opacity = turning ? `${Math.sin(Math.PI * arrived[i])}` : "0"; // Only while it moves.
        inner.style.transform = out ? `scale(${1 - out * 0.07})` : "";
        inner.style.opacity = out ? `${1 - out}` : "";
        card.toggleAttribute("data-moving", turning || (out > 0 && out < 1));
        if (arrived[i] > 0.55) card.dataset.seen = "";
        card.toggleAttribute("data-covered", out > 0.998);
        card.toggleAttribute("data-live", arrived[i] > 0.4 && out < 0.9);
        card.toggleAttribute("data-play", arrived[i] > 0.97 && out < 0.03);
      });
      arrived.forEach((a, i) => a > 0.55 && (top = i));
      // While a card rests, the one after it hops up to say there's more.
      const resting = top < 0 ? window.scrollY < 4 : arrived[top] === 1;
      cards.forEach((card, i) => card.toggleAttribute("data-next", resting && i === top + 1 && arrived[i] === 0));
      first?.toggleAttribute("data-past", top >= 0);
      const gone = deck.getBoundingClientRect().bottom < vh * 0.4;
      light(top < 0 || gone ? undefined : cards[top]);
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const basePin = () => parseFloat(getComputedStyle(deck).getPropertyValue("--pin")) * 16;

    const measure = () => {
      const on = !motion.matches;
      const vh = probe.offsetHeight; // Doesn't jump when a phone hides its address bar.
      deck.toggleAttribute("data-on", on);
      const pin = basePin();
      // A card taller than the window pins once its last line is showing, not its first.
      pins = cards.map((card) => (on ? Math.min(pin, vh - card.offsetHeight - 10) : pin));
      // Where scrolling may rest on each card, as distances below its mark. Tall cards get several.
      rests = pins.map((p) => {
        const extra = pin - p;
        if (extra <= 24) return [extra];
        const steps = Math.ceil(extra / ((vh - pin) * 0.8));
        return Array.from({ length: steps + 1 }, (_, k) => (extra * k) / steps);
      });
      cards.forEach((card, i) => {
        card.style.setProperty("top", on ? `${pins[i]}px` : "");
        card.style.setProperty("--level", `${pin - pins[i]}px`);
      });
      request();
    };

    /** Every resting place from the top of the page to the section after the deck. */
    const stops = () => {
      const y = window.scrollY;
      const pin = basePin();
      const list = [0];
      const spare = first ? y + first.getBoundingClientRect().bottom - window.innerHeight : 0;
      if (spare > 80) list.push(spare);
      marks.forEach((m, i) => rests[i].forEach((r) => list.push(y + m.getBoundingClientRect().top + r - pin)));
      if (last) list.push(y + last.getBoundingClientRect().top - pin - 24);
      return list.map(Math.round);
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
    const stopSnapping = snapScroll(stops, () => deck.hasAttribute("data-on"));
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    deck.addEventListener("focusin", onFocus);
    return () => {
      ro.disconnect();
      stopSnapping();
      light(undefined);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
      deck.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <div ref={ref} className="deck" style={{ "--n": slides.length } as React.CSSProperties}>
      <div aria-hidden data-probe className="invisible absolute h-[100svh] w-0" />
      {slides.map((s, i) => (
        <div key={s.id} className="contents">
          <div id={s.id} data-mark className="deck-mark" />
          <section data-slide data-nav={s.nav} data-tone={s.tone} className="slide" style={{ "--i": i } as React.CSSProperties}>
            <div className="slide-sheet">
              <span aria-hidden className="slide-shade" />
              <a href={`#${s.id}`} data-tab className={cn("slide-tab", tones[s.tone])}>
                <span aria-hidden className="sm:hidden">
                  {i + 1}
                </span>
                <span className="sr-only sm:not-sr-only">{s.tab}</span>
              </a>
              <a href={`#${s.id}`} data-cue aria-hidden tabIndex={-1} className="slide-cue">
                <ArrowDown className="h-6 w-6" strokeWidth={2.5} />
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
