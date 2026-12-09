"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface FlowingWaveProps {
  /** Fill color of the wave (matches the adjacent section background). */
  fillClass?: string;
  /** Flip vertically for bottom-of-section transitions. */
  flip?: boolean;
  /** Duration in seconds for one seamless horizontal drift cycle. */
  duration?: number;
  className?: string;
}

/**
 * Seamless 200%-wide SVG wave that drifts slowly and continuously,
 * creating a living Himalayan river / zigzag flow between sections.
 */
export function FlowingWave({
  fillClass = "text-chilli",
  flip = false,
  duration = 18,
  className,
}: FlowingWaveProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative w-full overflow-hidden leading-none select-none",
        flip && "rotate-180",
        className
      )}
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex w-[200%] will-change-transform"
      >
        {[0, 1].map((idx) => (
          <svg
            key={idx}
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            className={cn("h-10 w-1/2 shrink-0 fill-current sm:h-14 lg:h-16", fillClass)}
          >
            <path d="M0,45 C120,90 240,0 360,45 C480,90 600,0 720,45 C840,90 960,0 1080,45 C1200,90 1320,0 1440,45 L1440,90 L0,90 Z" />
          </svg>
        ))}
      </motion.div>
    </div>
  );
}
