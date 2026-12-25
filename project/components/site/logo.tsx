"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/** The logo as it was on the live site. */
export function Logo() {
  return (
    <div className="flex items-center space-x-2 group">
      <motion.div
        className="relative w-8 h-8"
        whileHover={{ scale: 1.1 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <Image
          src="/images/infinity-loop.webp"
          alt=""
          width={32}
          height={32}
          className="glass-mark relative w-full h-full object-contain"
          priority
          unoptimized
        />
      </motion.div>
      <motion.span
        className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-[rgb(var(--fg))] via-[rgb(var(--fg))] to-[rgb(var(--fg)/0.7)]"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        Humanloop
      </motion.span>
    </div>
  );
}
