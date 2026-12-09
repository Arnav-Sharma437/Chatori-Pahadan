"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface PopStarburstProps {
  label: string;
  sublabel?: string;
  tone?: "mustard" | "chilli" | "ivory" | "forest";
  className?: string;
}

const TONE_STYLES = {
  mustard: { fill: "#D49622", stroke: "#2B231D", text: "text-ink" },
  chilli: { fill: "#9E1F1B", stroke: "#FAF6EE", text: "text-ivory" },
  ivory: { fill: "#FAF6EE", stroke: "#223F2B", text: "text-forest" },
  forest: { fill: "#223F2B", stroke: "#F5E3B3", text: "text-mustard-soft" },
} as const;

/**
 * Artisanal Pahadi heritage seal / stamp with soft organic edges.
 */
export function PopStarburst({
  label,
  sublabel,
  tone = "forest",
  className,
}: PopStarburstProps) {
  const style = TONE_STYLES[tone];

  return (
    <motion.div
      whileHover={{ scale: 1.06, rotate: 4 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className={cn(
        "relative inline-flex h-24 w-24 items-center justify-center select-none drop-shadow-[0_10px_20px_rgba(28,24,21,0.18)] sm:h-28 sm:w-28",
        className
      )}
    >
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <circle cx="60" cy="60" r="54" fill={style.fill} />
        <circle
          cx="60"
          cy="60"
          r="47"
          fill="none"
          stroke={style.stroke}
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.7"
        />
      </svg>

      <div
        className={cn(
          "relative z-10 flex flex-col items-center justify-center px-3 text-center leading-tight",
          style.text
        )}
      >
        <span className="font-display text-xs font-semibold tracking-wider uppercase sm:text-sm">
          {label}
        </span>
        {sublabel ? (
          <span className="mt-0.5 text-[9px] font-medium tracking-[0.16em] uppercase opacity-90">
            {sublabel}
          </span>
        ) : null}
      </div>
    </motion.div>
  );
}

const MARQUEE_ITEMS = [
  "WILD & PURE",
  "SUN-CURED 21 DAYS IN HIMACHAL",
  "COLD-PRESSED KACHI GHANI OIL",
  "WOMEN-LED PAHADI KITCHENS",
  "ZERO SYNTHETIC PRESERVATIVES",
  "SINGLE-ORIGIN MOUNTAIN HARVEST",
] as const;

/**
 * Earthy Pahadi ticker strip in deep deodar forest green & warm mustard.
 */
export function PopMarquee({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-y border-parchment bg-forest py-3.5 text-ivory select-none",
        className
      )}
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
          (text, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-6 font-display text-xs font-medium tracking-[0.22em] text-mustard-soft uppercase sm:text-sm"
            >
              <span>{text}</span>
              <span className="inline-block h-1.5 w-1.5 rotate-45 bg-mustard" />
            </span>
          )
        )}
      </motion.div>
    </div>
  );
}
