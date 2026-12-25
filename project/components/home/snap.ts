/**
 * Snapping for a mouse wheel, a trackpad, touch and the keyboard.
 *
 * The browser's own scroll snapping pulls a single wheel click, and even a full
 * swipe on a phone, back to where it started. Here the page scrolls normally, and
 * when the movement runs out it glides on to the next resting place in that
 * direction. A big flick can still pass several cards.
 */
export function snapScroll(getStops: () => number[], isOn: () => boolean) {
  let source: "wheel" | "key" | "touch" | null = null;
  let touching = false;
  let dir = 1;
  let from = 0; // Where this gesture began
  let lastTime = 0;
  let lastSize = 0;
  let slowing = 0;
  let gliding = 0; // Animation frame
  let ignoreUntil = 0; // The tail of a trackpad flick keeps arriving after we land
  let idle: ReturnType<typeof setTimeout> | undefined;

  const cancel = () => {
    cancelAnimationFrame(gliding);
    gliding = 0;
  };

  const glide = (to: number) => {
    const start = window.scrollY;
    const time = Math.min(720, 380 + Math.abs(to - start) * 0.4);
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - t0) / time));
      window.scrollTo({ top: start + (to - start) * (1 - (1 - t) ** 3), behavior: "instant" });
      if (t < 1) gliding = requestAnimationFrame(step);
      else {
        gliding = 0;
        ignoreUntil = now + 900;
      }
    };
    cancel();
    source = null;
    gliding = requestAnimationFrame(step);
  };

  /** `early` means the flick is still fading, so only go forwards, never pull back. */
  const settle = (early = false) => {
    if (!source || gliding || touching || !isOn()) return;
    const y = window.scrollY;
    if (source === "touch") dir = Math.sign(y - from) || dir;
    const stops = getStops();
    const next = stops.findIndex((s) => s > y + 2);
    if (next < 1 || Math.abs(stops[next - 1] - y) <= 2) return;
    const [a, b] = [stops[next - 1], stops[next]];
    // Started between these two: a small push is enough. Flew in from further away: take the nearest.
    const near =
      from >= a - 2 && from <= b + 2 ? Math.min(source === "touch" ? 48 : 24, (b - a) / 3) : (b - a) * (source === "touch" ? 0.55 : 0.4);
    const goes = dir > 0 ? y - a > near : b - y > near;
    if (early && !goes) return;
    glide(dir > 0 === goes ? b : a);
  };

  const wait = () => {
    clearTimeout(idle);
    idle = setTimeout(() => settle(), 110);
  };

  const onWheel = (e: WheelEvent) => {
    if (e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !isOn()) return;
    if ((e.target as HTMLElement).closest?.("nav")) return;
    const size = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
    const way = Math.sign(e.deltaY);
    const pause = e.timeStamp - lastTime > 160;
    const turned = way !== dir;
    const fading = !pause && !turned && size < 80 && size <= lastSize + 4;
    slowing = !pause && !turned && size < lastSize ? slowing + 1 : size > lastSize || pause ? 0 : slowing;
    lastTime = e.timeStamp;
    lastSize = size;

    if (gliding) {
      if (!turned) return e.preventDefault();
      cancel();
    } else if (fading && performance.now() < ignoreUntil) return e.preventDefault();

    ignoreUntil = 0;
    if (pause || turned || source !== "wheel") from = window.scrollY;
    dir = way;
    source = "wheel";
    if (slowing >= 4 && size < 30) settle(true);
    wait();
  };

  const keys: Record<string, number> = { ArrowDown: 1, PageDown: 1, " ": 1, ArrowUp: -1, PageUp: -1 };
  const onKey = (e: KeyboardEvent) => {
    const way = keys[e.key];
    if (!way || e.ctrlKey || e.metaKey || e.altKey) return;
    if ((e.target as HTMLElement).closest?.("input, textarea, select, button, summary, nav")) return;
    if (gliding) return e.preventDefault();
    if (source !== "key") from = window.scrollY;
    dir = e.key === " " && e.shiftKey ? -1 : way;
    source = "key";
  };

  const onTouch = (e: TouchEvent) => {
    touching = e.touches.length > 0;
    if (e.type === "touchstart") {
      cancel();
      clearTimeout(idle);
      from = window.scrollY;
      source = e.touches.length > 1 ? null : "touch"; // Two fingers is a zoom.
    } else if (!touching) wait();
  };

  const onScroll = () => {
    if (source && !gliding) wait();
  };

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("keydown", onKey);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("touchstart", onTouch, { passive: true });
  window.addEventListener("touchend", onTouch, { passive: true });
  window.addEventListener("touchcancel", onTouch, { passive: true });
  window.addEventListener("pointerdown", cancel);
  return () => {
    cancel();
    clearTimeout(idle);
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("touchstart", onTouch);
    window.removeEventListener("touchend", onTouch);
    window.removeEventListener("touchcancel", onTouch);
    window.removeEventListener("pointerdown", cancel);
  };
}
