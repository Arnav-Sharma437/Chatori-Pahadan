"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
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

function TrustIcon({ children, tone }: { children: ReactNode; tone: "solid" | "sand" | "peach" }) {
  const circle =
    tone === "solid"
      ? "bg-[#F8E7B0] text-white"
      : tone === "sand"
        ? "bg-[#F8E7B0] text-[#000000]"
        : "bg-[#F8E7B0] text-[#000000]";

  return (
    <span className={cn("grid h-14 w-14 shrink-0 place-items-center rounded-full", circle)}>
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" aria-hidden="true">
        {children}
      </svg>
    </span>
  );
}

const TRUST_POINTS = [
  {
    title: "100% Natural",
    detail: "No artificial preservatives",
    tone: "solid" as const,
    icon: (
      <>
        <path d="M4.8 16.8c2.2-7.2 7.4-11 14.4-12.2-1.2 7-5 12.2-12.2 14.4-.8.2-1.6-.6-2.2-2.2Z" fill="currentColor" />
        <path d="M8 15.2c2.2-2 4.8-3.6 8-4.6" stroke="#F8E7B0" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Himachali Origin",
    detail: "Sourced from local farmers",
    tone: "sand" as const,
    icon: (
      <path
        d="M2.5 18.5 8.2 8.2l4 5.6L15.6 7.4 21.5 18.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    ),
  },
  {
    title: "Sustainable",
    detail: "People & planet friendly",
    tone: "solid" as const,
    icon: (
      <>
        <path
          fill="currentColor"
          d="M7.2 14.2c.1 3.4 2.2 5.4 4.8 5.4s4.7-2 4.8-5.4H7.2Z"
        />
        <path
          fill="currentColor"
          d="M5.1 13.6c-.8-1.6.1-3.2 1.8-3.1.5 0 .9.2 1.2.6.2-1.5.8-2.6 1.8-2.6.7 0 1.2.6 1.4 1.5.3-1.6 1-2.6 1.9-2.6.9 0 1.5 1.1 1.6 2.6.4-.3.9-.5 1.4-.4 1.5.2 2.2 1.8 1.5 3.2l-1.2 2.2H6.2l-1.1-1.4Z"
        />
        <path d="M12 8.6V5.2" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <path d="M12 6.4c1.4 0 2.2-.7 2.6-1.8-1 .3-1.8.8-2.3 1.6M12 6.8c-1.2-.1-1.9-.7-2.3-1.6.8.3 1.5.8 2 1.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Traditional Recipes",
    detail: "Authentic Himachali taste",
    tone: "peach" as const,
    icon: (
      <path
        d="M12 19.2s-6.4-3.7-6.4-8A3.6 3.6 0 0 1 12 8.2a3.6 3.6 0 0 1 6.4 3c0 4.3-6.4 8-6.4 8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    ),
  },
];

/**
 * Static trust row that replaces the scrolling benefits marquee.
 */
export function PopMarquee({ className }: { className?: string }) {
  return (
    <section
      aria-label="Store highlights and benefits"
      className={cn("border-y border-[#008F86]/10 bg-[#ffffff]", className)}
    >
      <ul className="mx-auto grid max-w-[1440px] gap-5 px-5 py-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-0 lg:px-12">
        {TRUST_POINTS.map((point, index) => (
          <li
            key={point.title}
            className={cn(
              "flex items-center gap-3.5 lg:px-6",
              index > 0 && "lg:border-l lg:border-[#008F86]/15",
            )}
          >
            <TrustIcon tone={point.tone}>{point.icon}</TrustIcon>
            <div className="min-w-0">
              <p className="font-display text-sm font-semibold text-[#000000] sm:text-base">{point.title}</p>
              <p className="text-xs text-[#3a3a3a] sm:text-sm">{point.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
