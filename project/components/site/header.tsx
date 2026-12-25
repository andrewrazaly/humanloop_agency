"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { site, type NavGroup } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

export function Header({ nav }: { nav: NavGroup[] }) {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMenu(false);
    setOpen(null);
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

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className="on-dark fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10"
    >
      <div className="mx-auto px-4 sm:px-6 lg:container lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="group" aria-label="Humanloop home">
            <Logo />
          </Link>

          <div className="hidden items-center lg:flex">
            {nav.map((g) =>
              g.items || g.columns ? (
                <Dropdown
                  key={g.title}
                  group={g}
                  active={current(g.href)}
                  open={open === g.title}
                  otherOpen={open !== null && open !== g.title}
                  setOpen={(v) => setOpen((now) => (v ? g.title : now === g.title ? null : now))}
                />
              ) : (
                <Link
                  key={g.title}
                  href={g.href}
                  aria-current={current(g.href) ? "page" : undefined}
                  className={cn(
                    "flex h-11 items-center px-3 text-[0.9375rem] font-medium transition-colors duration-150 hover:text-white",
                    current(g.href) ? "text-white" : "text-white/75",
                  )}
                >
                  {g.title}
                </Link>
              ),
            )}
            <Link
              href="/contact"
              className="ml-4 flex h-11 items-center rounded-full bg-sage px-5 text-[0.9375rem] font-semibold text-black transition-colors duration-150 hover:bg-white"
            >
              Book a call
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden grid h-11 w-11 -mr-2.5 place-items-center text-white/70 hover:text-white transition-colors"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
          >
            {menu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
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

function Dropdown({
  group,
  active,
  open,
  otherOpen,
  setOpen,
}: {
  group: NavGroup;
  active: boolean;
  open: boolean;
  otherOpen: boolean;
  setOpen: (v: boolean) => void;
}) {
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);
  const closeOnLink = (e: React.MouseEvent) => (e.target as HTMLElement).closest("a") && setOpen(false);
  return (
    <div
      className={cn("flex h-16 items-center sm:h-20", !group.columns && "relative")}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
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
      <div className="flex items-center">
        <Link
          href={group.href}
          className={cn(
            "flex h-11 items-center pl-3 text-[0.9375rem] font-medium transition-colors duration-150 hover:text-white",
            active || open ? "text-white" : "text-white/75",
          )}
        >
          {group.title}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-label={`Show ${group.title.toLowerCase()}`}
          onClick={() => setOpen(!open)}
          className="grid h-11 w-8 place-items-center text-white/60 hover:text-white"
        >
          <ChevronDown className={cn("h-4 w-4 transition-transform duration-150", open && "rotate-180")} />
        </button>
      </div>
      {open && group.columns && (
        <div className="absolute inset-x-0 top-full border-y border-white/15 bg-black" onClick={closeOnLink}>
          <div className="mx-auto max-h-[calc(100dvh-5rem)] overflow-y-auto px-4 pb-9 pt-8 sm:px-6 lg:container lg:px-8">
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
          <ul className="w-[21rem] border border-white/15 bg-black py-2">
            {group.items.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="block px-5 py-3 transition-colors duration-150 hover:bg-white/10">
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
