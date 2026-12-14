"use client";

import { motion } from "framer-motion";
import {
  BadgeCheck,
  Banknote,
  CookingPot,
  FlaskConicalOff,
  Sprout,
  Truck,
  Users,
} from "lucide-react";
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
  { icon: Users, line1: "4L+", line2: "Customers" },
  { icon: BadgeCheck, line1: "FDA & FSSAI", line2: "Approved" },
  { icon: Truck, line1: "Free", line2: "Shipping" },
  { icon: Banknote, line1: "Cash on", line2: "Delivery" },
  { icon: FlaskConicalOff, line1: "NO Chemical", line2: "Preservatives" },
  { icon: CookingPot, line1: "Homemade", line2: "Pickles" },
  { icon: Sprout, line1: "Himachal", line2: "Organic" },
] as const;

const MARQUEE_TRACK_REPEATS = [0, 1] as const;

/**
 * Clean icon-driven marquee strip inspired by artisanal D2C trust bars (no emojis).
 */
export function PopMarquee({ className }: { className?: string }) {
  return (
    <div
      aria-label="Store highlights and benefits"
      className={cn(
        "relative w-full overflow-hidden border-y border-white/15 bg-[#E8611A] py-3.5 text-white select-none sm:py-4",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#E8611A] to-transparent sm:w-16"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#E8611A] to-transparent sm:w-16"
      />

      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="flex w-max items-center whitespace-nowrap will-change-transform"
      >
        {[0, 1].map((halfIdx) => (
          <div
            key={halfIdx}
            aria-hidden={halfIdx === 1}
            className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14 lg:gap-16 lg:pr-16"
          >
            {MARQUEE_TRACK_REPEATS.map((repeatIdx) =>
              MARQUEE_ITEMS.map((item) => {
                const Icon = item.icon;
                const isDuplicate = halfIdx === 1 || repeatIdx > 0;
                return (
                  <div
                    key={`${halfIdx}-${repeatIdx}-${item.line1}-${item.line2}`}
                    aria-hidden={isDuplicate || undefined}
                    className="inline-flex shrink-0 items-center gap-3 text-white sm:gap-3.5"
                  >
                    <Icon
                      className="h-6 w-6 shrink-0 stroke-[1.7] text-white sm:h-7 sm:w-7"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col leading-tight">
                      <span className="font-display text-xs font-semibold tracking-wide text-white sm:text-sm">
                        {item.line1}{" "}
                      </span>
                      <span className="font-display text-xs font-semibold tracking-wide text-white/95 sm:text-sm">
                        {item.line2}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
