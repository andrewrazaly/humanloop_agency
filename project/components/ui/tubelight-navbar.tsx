"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

export function NavBar({ items, className }: { items: NavItem[]; className?: string }) {
  const [active, setActive] = useState(items[0].name);
  const [past, setPast] = useState(false);

  // It belongs to the first screen. Once the visitor scrolls into the page the
  // header takes over, so this steps aside instead of covering the content.
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.45);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-0 sm:bottom-0 left-1/2 -translate-x-1/2 z-50 mb-6 hidden lg:block transition-[opacity,visibility] duration-300",
        past && "invisible opacity-0",
        className,
      )}
    >
      <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 py-2 px-2 rounded-full shadow-2xl">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.name;
          return (
            <Link
              key={item.name}
              href={item.url}
              onClick={() => setActive(item.name)}
              className={cn(
                "relative cursor-pointer text-sm font-semibold px-6 py-2 rounded-full transition-colors",
                "text-white/80 hover:text-white",
                isActive && "bg-white/90 text-black shadow-lg",
              )}
            >
              <span className="hidden md:inline">{item.name}</span>
              <span className="md:hidden">
                <Icon size={18} strokeWidth={2.5} />
              </span>
              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 w-full bg-white/90 rounded-full -z-10 shadow-lg"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-white rounded-t-full shadow-lg">
                    <div className="absolute w-12 h-6 bg-white/30 rounded-full blur-md -top-2 -left-2" />
                    <div className="absolute w-8 h-6 bg-white/30 rounded-full blur-md -top-1" />
                    <div className="absolute w-4 h-4 bg-white/30 rounded-full blur-sm top-0 left-2" />
                  </div>
                </motion.div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
