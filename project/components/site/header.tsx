"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { site, type NavGroup } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

export function Header({ nav }: { nav: NavGroup[] }) {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [card, setCard] = useState<{ nav?: string; tone?: string } | null>(null);
  const [light, setLight] = useState(false);
  const [panelLight, setPanelLight] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // On the homepage the light follows the card you're looking at.
  useEffect(() => {
    const onCard = (e: Event) => setCard((e as CustomEvent<{ nav?: string; tone?: string } | undefined>).detail ?? null);
    window.addEventListener("deck:nav", onCard);
    return () => window.removeEventListener("deck:nav", onCard);
  }, []);

  // Glass takes its colour from what's behind it, so the words on it switch between white and black.
  useEffect(() => {
    let frame = 0;
    const look = () => {
      frame = 0;
      const el = navRef.current;
      const bar = el?.querySelector("[data-bar]")?.getBoundingClientRect();
      if (!el || !bar) return;
      const isLight = (y: number) =>
        [0.1, 0.3, 0.5, 0.7, 0.9].filter((x) => {
          const under = document.elementsFromPoint(bar.left + bar.width * x, y).find((n) => !el.contains(n));
          return under?.closest(".on-light, .on-dark")?.classList.contains("on-light");
        }).length > 2;
      setLight(isLight(bar.top + bar.height / 2));
      setPanelLight(isLight(bar.bottom + 200));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(look);
    };
    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [pathname]);

  useEffect(() => {
    setMenu(false);
    setOpen(null);
    setHovered(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenu(false);
      setOpen(null);
    };
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  // A link to the page you're already on doesn't change the path, so close here too.
  const closeOnLink = (e: React.MouseEvent) => (e.target as HTMLElement).closest("a") && setMenu(false);

  const current = (href: string) => pathname === href || pathname.startsWith(href + "/");

  const lit = open ?? hovered ?? nav.find((g) => current(g.href))?.title ?? card?.nav;

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className={cn("pointer-events-none fixed inset-x-0 top-0 z-50 px-2 pt-1.5 sm:px-4 sm:pt-2.5", glassTone(light))}
    >
      <div data-bar className="pointer-events-auto relative isolate mx-auto max-w-[80rem]">
        {/* The glass is its own layer, so the menus below can be glass too. */}
        <span aria-hidden className="glass absolute inset-0 -z-10 rounded-full" data-spill={card?.tone} />
        <div className="flex h-[3.25rem] items-center justify-between pl-4 pr-1 sm:h-[3.75rem] sm:pl-5 sm:pr-1.5">
          <Link href="/" className="group" aria-label="Humanloop home">
            <Logo />
          </Link>

          <div className="hidden items-center lg:flex" onPointerLeave={() => setHovered(null)}>
            {nav.map((g) =>
              g.items || g.columns ? (
                <Dropdown
                  key={g.title}
                  group={g}
                  lit={lit === g.title}
                  current={current(g.href)}
                  panelLight={panelLight}
                  onHover={() => setHovered(g.title)}
                  open={open === g.title}
                  otherOpen={open !== null && open !== g.title}
                  setOpen={(v) => setOpen((now) => (v ? g.title : now === g.title ? null : now))}
                />
              ) : (
                <Link
                  key={g.title}
                  href={g.href}
                  aria-current={current(g.href) ? "page" : undefined}
                  onPointerEnter={() => setHovered(g.title)}
                  className={cn(item, "px-2.5 xl:px-4", lit === g.title ? "text-[rgb(var(--on-lamp))]" : "text-[rgb(var(--fg)/0.85)]")}
                >
                  {lit === g.title && <Lamp />}
                  {g.title}
                </Link>
              ),
            )}
          </div>
          <Link
            href="/contact"
            className="hidden h-12 items-center rounded-full bg-[var(--call)] px-5 text-sm font-semibold text-[var(--on-call)] transition-colors duration-150 hover:bg-[var(--call-hover)] lg:flex xl:px-6"
          >
            Book a call
          </Link>

          <button
            type="button"
            className="lg:hidden grid h-11 w-11 place-items-center rounded-full bg-[rgb(var(--fg)/0.1)] transition-colors hover:bg-[rgb(var(--fg)/0.2)]"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
          >
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menu && (
        <div
          id="mobile-menu"
          onClick={closeOnLink}
          className={cn(
            glassTone(panelLight),
            "glass-panel pointer-events-auto mt-2 max-h-[calc(100dvh-4.75rem)] overflow-y-auto overscroll-contain rounded-[1.75rem] sm:max-h-[calc(100dvh-5.5rem)] lg:hidden",
          )}
        >
          <div className="px-5 pb-5 pt-2 sm:px-6">
            {nav.map((g) => (
              <div key={g.title} className="border-b border-[rgb(var(--fg)/0.15)] py-2">
                <Link href={g.href} className="flex min-h-[3rem] items-center font-display text-2xl font-semibold tracking-tight">
                  {g.title}
                </Link>
                {g.columns?.map((c) => (
                  <details key={c.title} className="group border-t border-[rgb(var(--fg)/0.1)]">
                    <summary className="flex min-h-[3rem] cursor-pointer list-none items-center justify-between text-lg text-[rgb(var(--fg)/0.85)] [&::-webkit-details-marker]:hidden">
                      {c.title}
                      <ChevronDown
                        aria-hidden
                        className="h-5 w-5 text-[rgb(var(--fg)/0.6)] transition-transform duration-150 group-open:rotate-180"
                      />
                    </summary>
                    <div className="grid grid-cols-2 gap-x-4 pb-3">
                      {c.items.map((i) => (
                        <Link
                          key={i.href}
                          href={i.href}
                          className="flex min-h-[2.75rem] items-center text-base leading-snug text-[rgb(var(--fg)/0.75)]"
                        >
                          {i.title}
                        </Link>
                      ))}
                    </div>
                  </details>
                ))}
                {g.items && (
                  <div className="grid grid-cols-2 gap-x-4 pb-2">
                    {g.items.map((i) => (
                      <Link key={i.href} href={i.href} className="flex min-h-[2.75rem] items-center text-base text-[rgb(var(--fg)/0.75)]">
                        {i.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-7 flex flex-col gap-3">
              <Link href="/contact" className="btn-sage">
                Book a call
              </Link>
              <a href={site.phoneHref} className="btn-line">
                Call {site.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

/** White words on dark glass, or black words on light glass. */
const glassTone = (light: boolean) => (light ? "glass-light on-light" : "glass-dark on-dark");

/** One item in the glass bar. The lamp sits behind its text. */
const item = "relative z-0 flex h-9 items-center rounded-full text-sm font-semibold transition-colors duration-200";

/** The white pill and its glow, from the hero's bar. It slides from item to item. */
function Lamp() {
  const still = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      layoutId="top-lamp"
      initial={false}
      transition={still ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }}
      className="absolute inset-0 -z-10 rounded-full bg-[rgb(var(--lamp)/0.92)] shadow-lg"
    >
      <span className="absolute -top-2 left-1/2 h-1 w-8 -translate-x-1/2 rounded-t-full bg-[rgb(var(--lamp))]">
        <span className="lamp-glow absolute -left-2 -top-2 h-6 w-12 rounded-full bg-[rgb(var(--lamp)/0.3)] blur-md" />
        <span className="lamp-glow absolute -top-1 h-6 w-8 rounded-full bg-[rgb(var(--lamp)/0.3)] blur-md" />
        <span className="lamp-glow absolute left-2 top-0 h-4 w-4 rounded-full bg-[rgb(var(--lamp)/0.3)] blur-sm" />
      </span>
    </motion.span>
  );
}

function Dropdown({
  group,
  lit,
  current,
  panelLight,
  onHover,
  open,
  otherOpen,
  setOpen,
}: {
  group: NavGroup;
  lit: boolean;
  current: boolean;
  panelLight: boolean;
  onHover: () => void;
  open: boolean;
  otherOpen: boolean;
  setOpen: (v: boolean) => void;
}) {
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);
  const closeOnLink = (e: React.MouseEvent) => (e.target as HTMLElement).closest("a") && setOpen(false);
  return (
    <div
      className={cn("flex h-[3.75rem] items-center", !group.columns && "relative")}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        onHover();
        clearTimeout(timer.current);
        // If another menu is open, the pointer may only be passing through on its way to a link.
        if (otherOpen) timer.current = setTimeout(() => setOpen(true), 180);
        else setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        // A short wait, so moving diagonally towards a link doesn't shut the menu.
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setOpen(false), 250);
      }}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <div className={cn(item, lit ? "text-[rgb(var(--on-lamp))]" : "text-[rgb(var(--fg)/0.85)]")}>
        {lit && <Lamp />}
        <Link href={group.href} aria-current={current ? "page" : undefined} className="flex h-9 items-center rounded-full pl-2.5 xl:pl-4">
          {group.title}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-label={`Show ${group.title.toLowerCase()}`}
          onClick={() => setOpen(!open)}
          className="grid h-9 w-7 place-items-center rounded-full xl:w-9"
        >
          <ChevronDown className={cn("h-4 w-4 transition-transform duration-150", open && "rotate-180")} />
        </button>
      </div>
      {open && group.columns && (
        <div className={cn(glassTone(panelLight), "absolute inset-x-0 top-full pt-2")} onClick={closeOnLink}>
          <div className="glass-panel max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[1.75rem] px-8 pb-9 pt-7">
            <div className="grid grid-cols-5 gap-x-6">
              {group.columns.map((c) => (
                <div key={c.title}>
                  <Link
                    href={c.href}
                    className="flex min-h-[2.5rem] items-center border-b border-[rgb(var(--fg)/0.2)] pb-2 font-semibold text-[rgb(var(--fg))] hover:underline hover:underline-offset-4"
                  >
                    {c.title}
                  </Link>
                  <ul className="mt-2">
                    {c.items.map((i) => (
                      <li key={i.href}>
                        <Link
                          href={i.href}
                          className="block py-[0.4375rem] text-[0.9375rem] leading-snug text-[rgb(var(--fg)/0.75)] transition-colors duration-150 hover:text-[rgb(var(--fg))]"
                        >
                          {i.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {open && group.items && (
        <div className={cn(glassTone(panelLight), "absolute left-0 top-full pt-2")} onClick={closeOnLink}>
          <ul className="glass-panel w-[21rem] rounded-[1.75rem] p-2">
            {group.items.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="block rounded-2xl px-4 py-3 transition-colors duration-150 hover:bg-[rgb(var(--fg)/0.1)]">
                  <span className="block font-semibold text-[rgb(var(--fg))]">{i.title}</span>
                  <span className="mt-0.5 block text-sm text-[rgb(var(--fg)/0.65)]">{i.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
