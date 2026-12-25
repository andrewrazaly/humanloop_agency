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
  const [card, setCard] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // On the homepage the light follows the card you're looking at.
  useEffect(() => {
    const onCard = (e: Event) => setCard((e as CustomEvent<string | undefined>).detail ?? null);
    window.addEventListener("deck:nav", onCard);
    return () => window.removeEventListener("deck:nav", onCard);
  }, []);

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

  const lit = open ?? hovered ?? nav.find((g) => current(g.href))?.title ?? card;

  return (
    <nav ref={navRef} aria-label="Main" className="on-dark fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black">
      <div className="mx-auto px-4 sm:px-6 lg:container lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="group" aria-label="Humanloop home">
            <Logo />
          </Link>

          {/* The same glass and lamp as the bar in the hero. */}
          <div
            className="hidden items-center rounded-full border border-white/20 bg-white/10 p-1.5 shadow-2xl lg:flex"
            onPointerLeave={() => setHovered(null)}
          >
            {nav.map((g) =>
              g.items || g.columns ? (
                <Dropdown
                  key={g.title}
                  group={g}
                  lit={lit === g.title}
                  current={current(g.href)}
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
                  className={cn(item, "px-2.5 xl:px-4", lit === g.title ? "text-black" : "text-white/80")}
                >
                  {lit === g.title && <Lamp />}
                  {g.title}
                </Link>
              ),
            )}
          </div>
          <Link
            href="/contact"
            className="hidden h-12 items-center rounded-full bg-sage px-5 text-sm font-semibold text-black transition-colors duration-150 hover:bg-white lg:flex xl:px-6"
          >
            Book a call
          </Link>

          <button
            type="button"
            className="lg:hidden grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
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
          className="lg:hidden h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-black text-white sm:h-[calc(100dvh-5rem)]"
        >
          <div className="px-4 pb-10 pt-2 sm:px-6">
            {nav.map((g) => (
              <div key={g.title} className="border-b border-white/15 py-2">
                <Link href={g.href} className="flex min-h-[3rem] items-center font-display text-2xl font-semibold tracking-tight">
                  {g.title}
                </Link>
                {g.columns?.map((c) => (
                  <details key={c.title} className="group border-t border-white/10">
                    <summary className="flex min-h-[3rem] cursor-pointer list-none items-center justify-between text-lg text-white/85 [&::-webkit-details-marker]:hidden">
                      {c.title}
                      <ChevronDown aria-hidden className="h-5 w-5 text-white/60 transition-transform duration-150 group-open:rotate-180" />
                    </summary>
                    <div className="grid grid-cols-2 gap-x-4 pb-3">
                      {c.items.map((i) => (
                        <Link key={i.href} href={i.href} className="flex min-h-[2.75rem] items-center text-base leading-snug text-white/75">
                          {i.title}
                        </Link>
                      ))}
                    </div>
                  </details>
                ))}
                {g.items && (
                  <div className="grid grid-cols-2 gap-x-4 pb-2">
                    {g.items.map((i) => (
                      <Link key={i.href} href={i.href} className="flex min-h-[2.75rem] items-center text-base text-white/75">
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
      className="absolute inset-0 -z-10 rounded-full bg-white/90 shadow-lg"
    >
      <span className="absolute -top-2 left-1/2 h-1 w-8 -translate-x-1/2 rounded-t-full bg-white shadow-lg">
        <span className="absolute -left-2 -top-2 h-6 w-12 rounded-full bg-white/30 blur-md" />
        <span className="absolute -top-1 h-6 w-8 rounded-full bg-white/30 blur-md" />
        <span className="absolute left-2 top-0 h-4 w-4 rounded-full bg-white/30 blur-sm" />
      </span>
    </motion.span>
  );
}

function Dropdown({
  group,
  lit,
  current,
  onHover,
  open,
  otherOpen,
  setOpen,
}: {
  group: NavGroup;
  lit: boolean;
  current: boolean;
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
      className={cn("-my-[1.0625rem] flex h-20 items-center", !group.columns && "relative")}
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
      <div className={cn(item, lit ? "text-black" : "text-white/80")}>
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
        <div className="absolute inset-x-4 top-full rounded-3xl border border-white/20 bg-ink shadow-2xl" onClick={closeOnLink}>
          <div className="mx-auto max-h-[calc(100dvh-6rem)] overflow-y-auto px-8 pb-9 pt-7">
            <div className="grid grid-cols-5 gap-x-6">
              {group.columns.map((c) => (
                <div key={c.title}>
                  <Link
                    href={c.href}
                    className="flex min-h-[2.5rem] items-center border-b border-white/20 pb-2 font-semibold text-white hover:underline hover:underline-offset-4"
                  >
                    {c.title}
                  </Link>
                  <ul className="mt-2">
                    {c.items.map((i) => (
                      <li key={i.href}>
                        <Link
                          href={i.href}
                          className="block py-[0.4375rem] text-[0.9375rem] leading-snug text-white/75 transition-colors duration-150 hover:text-white"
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
        <div className="absolute left-0 top-full" onClick={closeOnLink}>
          <ul className="w-[21rem] rounded-3xl border border-white/20 bg-ink p-2 shadow-2xl">
            {group.items.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="block rounded-2xl px-4 py-3 transition-colors duration-150 hover:bg-white/10">
                  <span className="block font-semibold text-white">{i.title}</span>
                  <span className="mt-0.5 block text-sm text-white/65">{i.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
