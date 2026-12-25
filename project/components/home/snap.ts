/**
 * One gesture, one card.
 *
 * Inside the deck the page doesn't scroll freely. A wheel turn, trackpad flick or
 * key press moves exactly one resting place, at one steady pace. On a touchscreen
 * the card follows the finger and lands when it lifts. Past the last resting place
 * the page scrolls normally again.
 */

const PACE = 1000; // ms from one card to the next
const steady = (t: number) => 1 - (1 - t ** 1.3) ** 3.4;
const release = (t: number) => 1 - (1 - t) ** 3;

export function snapScroll(getStops: () => number[], isOn: () => boolean) {
  let frame = 0;
  let target = 0;
  let queued = 0;

  const glide = (to: number, time = PACE, ease = steady) => {
    const start = window.scrollY;
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - t0) / time));
      window.scrollTo({ top: start + (to - start) * ease(t), behavior: "instant" });
      if (t < 1) {
        frame = requestAnimationFrame(step);
        return;
      }
      frame = 0;
      const way = queued;
      queued = 0;
      if (way) move(way);
    };
    cancelAnimationFrame(frame);
    target = to;
    frame = requestAnimationFrame(step);
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    queued = 0;
  };

  const next = (way: number, y = window.scrollY) => {
    const stops = getStops();
    return way > 0 ? stops.find((s) => s > y + 2) : stops.filter((s) => s < y - 2).pop();
  };

  /** Whether a gesture this way is ours. Below the last resting place it belongs to the browser. */
  const ours = (way: number) => {
    const end = getStops().at(-1) ?? 0;
    const y = window.scrollY;
    return way > 0 ? y < end - 2 : y > 2 && y <= end + 2;
  };

  const move = (way: number) => {
    const to = next(way);
    if (to !== undefined) glide(to);
  };

  const skip = (target: EventTarget | null, what: string) => (target as HTMLElement | null)?.closest?.(what);

  /* ---------- Wheel and trackpad ---------- */

  let lastTime = 0;
  let lastSize = 0;
  let lastWay = 0;
  let sum = 0;
  let tail = false; // A trackpad keeps sending the end of a flick long after the card has landed.

  const onWheel = (e: WheelEvent) => {
    if (e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !isOn() || skip(e.target, "nav")) return;
    const size = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
    const way = Math.sign(e.deltaY);
    const pause = e.timeStamp - lastTime > 140;
    const notch = size >= 40 && size === lastSize; // A mouse wheel being turned steadily
    const fresh = pause || notch || way !== lastWay || size > lastSize * 1.6 + 6;
    lastTime = e.timeStamp;
    lastSize = size;
    lastWay = way;
    gesture = true;

    if (frame) {
      e.preventDefault();
      if (pause) queued = way;
      return;
    }
    if (tail && !fresh) return e.preventDefault();
    if (fresh) sum = 0;
    tail = false;
    if (!ours(way)) return;
    e.preventDefault();
    sum += size;
    if (sum < 8) return;
    tail = true;
    move(way);
  };

  /* ---------- Keyboard ---------- */

  const keys: Record<string, number> = { ArrowDown: 1, PageDown: 1, " ": 1, ArrowUp: -1, PageUp: -1 };
  const onKey = (e: KeyboardEvent) => {
    gesture = false;
    const way = e.key === " " && e.shiftKey ? -1 : keys[e.key];
    if (!way || e.ctrlKey || e.metaKey || e.altKey || !isOn()) return;
    if (skip(e.target, "input, textarea, select, button, summary, nav")) return;
    if (frame) return e.preventDefault();
    if (!ours(way)) return;
    e.preventDefault();
    move(way);
  };

  /* ---------- Touch ---------- */

  type Drag = { x: number; y: number; top: number; min: number; max: number; from: number; held: boolean; trail: [number, number][] };
  let drag: Drag | null = null;
  let caught = false; // The finger landed while a card was still moving
  let touching = false;

  const onTouchStart = (e: TouchEvent) => {
    touching = true;
    gesture = true;
    if (drag?.held) land();
    drag = null;
    if (e.touches.length !== 1 || !isOn() || skip(e.target, "nav, input")) return;
    caught = frame > 0;
    const top = window.scrollY;
    const from = caught ? target : top;
    stop();
    const t = e.touches[0];
    drag = {
      x: t.clientX,
      y: t.clientY,
      top,
      from,
      min: Math.min(top, next(-1, from) ?? 0),
      max: Math.max(top, next(1, from) ?? top),
      held: false,
      trail: [],
    };
  };

  const onTouchMove = (e: TouchEvent) => {
    if (!drag) return;
    const t = e.touches[0];
    const dx = t.clientX - drag.x;
    const dy = t.clientY - drag.y;
    if (!drag.held) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 4) return;
      // Sideways, zooming, past the end, or already scrolling: leave it to the browser.
      if (Math.abs(dx) > Math.abs(dy) || !e.cancelable || !(caught || ours(-Math.sign(dy)))) {
        drag = null;
        if (caught) land();
        return;
      }
      drag.held = true;
    }
    e.preventDefault();
    drag.trail = [...drag.trail.slice(-5), [e.timeStamp, t.clientY]];
    window.scrollTo({ top: Math.min(drag.max, Math.max(drag.min, drag.top - dy)), behavior: "instant" });
  };

  /** The finger has lifted: carry on to the next card, or settle back if it barely moved. */
  const land = () => {
    const d = drag;
    drag = null;
    const y = window.scrollY;
    if (!d?.held) {
      if (caught) glide(target, 700, release);
      caught = false;
      return;
    }
    caught = false;
    const [a, b] = [d.trail[0], d.trail[d.trail.length - 1]];
    const speed = b[0] > a[0] ? (a[1] - b[1]) / (b[0] - a[0]) : 0; // px per ms, down the page
    const moved = y - d.from;
    const way = Math.abs(speed) > 0.2 ? Math.sign(speed) : Math.abs(moved) > 60 ? Math.sign(moved) : 0;
    // Flicking back the way you came returns to where you started.
    const to = way && (!moved || way === Math.sign(moved)) ? (next(way, d.from) ?? d.from) : d.from;
    const time = Math.abs(speed) > 0.2 ? (3 * Math.abs(to - y)) / Math.abs(speed) : 850;
    glide(to, Math.min(900, Math.max(600, time)), release);
  };

  const onTouchEnd = (e: TouchEvent) => {
    touching = e.touches.length > 0;
    if (!touching) land();
  };

  /* ---------- Coming back up from the free part of the page ---------- */

  let gesture = false; // Only tidy up after a scroll gesture, never after a link or the Tab key.
  let idle: ReturnType<typeof setTimeout> | undefined;
  let before = window.scrollY;
  let going = 1;

  const onScroll = () => {
    const y = window.scrollY;
    if (y !== before) going = Math.sign(y - before);
    before = y;
    if (frame || !gesture) return;
    clearTimeout(idle);
    idle = setTimeout(() => {
      if (frame || touching || !isOn()) return;
      const stops = getStops();
      if (window.scrollY >= stops[stops.length - 1] || stops.some((s) => Math.abs(s - window.scrollY) <= 2)) return;
      glide(next(going) ?? stops[0], 700, release);
    }, 120);
  };

  const onClick = (e: MouseEvent) => {
    if (skip(e.target, "[data-cue]") && isOn() && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      if (!frame) move(1);
      return;
    }
    if (!skip(e.target, "a")) return;
    gesture = false;
    stop();
  };

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("keydown", onKey);
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchmove", onTouchMove, { passive: false });
  window.addEventListener("touchend", onTouchEnd, { passive: true });
  window.addEventListener("touchcancel", onTouchEnd, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("click", onClick);
  return () => {
    stop();
    clearTimeout(idle);
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("touchstart", onTouchStart);
    window.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener("touchend", onTouchEnd);
    window.removeEventListener("touchcancel", onTouchEnd);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("click", onClick);
  };
}
