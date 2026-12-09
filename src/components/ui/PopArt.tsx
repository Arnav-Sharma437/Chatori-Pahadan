"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface PopStarburstProps {
  label: string;
  sublabel?: string;
  tone?: "mustard" | "chilli" | "ivory";
  className?: string;
}

const TONE_STYLES = {
  mustard: { fill: "#D49622", text: "text-ink" },
  chilli: { fill: "#9E1F1B", text: "text-ivory" },
  ivory: { fill: "#FAF6EE", text: "text-ink" },
} as const;

/**
 * Classic Pop Art 14-point comic starburst sticker with bold ink outline.
 */
export function PopStarburst({
  label,
  sublabel,
  tone = "mustard",
  className,
}: PopStarburstProps) {
  const style = TONE_STYLES[tone];

  return (
    <motion.div
      whileHover={{ scale: 1.08, rotate: 6 }}
      transition={{ type: "spring", stiffness: 280, damping: 18 }}
      className={cn(
        "relative inline-flex h-28 w-28 items-center justify-center select-none drop-shadow-[4px_4px_0px_#1c1815] sm:h-32 sm:w-32",
        className
      )}
    >
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <polygon
          points="60,3 71,22 93,12 91,34 114,38 100,56 117,73 95,80 100,102 78,96 70,117 55,100 37,114 35,92 12,96 22,76 4,62 23,49 12,28 34,30 39,8 55,22"
          fill={style.fill}
          stroke="#1C1815"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      </svg>

      <div
        className={cn(
          "relative z-10 flex flex-col items-center justify-center px-3 text-center leading-none",
          style.text
        )}
      >
        <span className="font-display text-sm font-bold tracking-tight uppercase sm:text-base">
          {label}
        </span>
        {sublabel ? (
          <span className="mt-0.5 text-[10px] font-bold tracking-wider uppercase opacity-90">
            {sublabel}
          </span>
        ) : null}
      </div>
    </motion.div>
  );
}

const MARQUEE_ITEMS = [
  "SUN-CURED 21 DAYS",
  "KANGRA LAL MIRCH",
  "100% KACHI GHANI OIL",
  "HIMALAYAN A2 GHEE",
  "ZERO PRESERVATIVES",
  "WILD KULLU FORAGE",
] as const;

/**
 * High-energy Pop Art marquee ticker strip.
 */
export function PopMarquee({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-y-2 border-ink bg-mustard py-3.5 text-ink select-none",
        className
      )}
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
          (text, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-6 font-display text-sm font-bold tracking-[0.18em] uppercase sm:text-base"
            >
              <span>{text}</span>
              <span className="inline-block h-2.5 w-2.5 rotate-45 border border-ink bg-chilli" />
            </span>
          )
        )}
      </motion.div>
    </div>
  );
}
