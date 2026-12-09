"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/cn";

type GarnishVariant = "nimbu" | "achaar-bowl" | "chilli";

interface ScrollGarnishProps {
  variant: GarnishVariant;
  /** Degrees to rotate over full page scroll (negative rotates counter-clockwise). */
  degrees?: number;
  className?: string;
}

/**
 * Floating culinary garnish (Galgal Nimbu slice, Achaar bowl, or Red Chilli)
 * that smoothly rotates in sync with page scroll.
 */
export function ScrollGarnish({
  variant,
  degrees = 360,
  className,
}: ScrollGarnishProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.6,
  });

  const rotate = useTransform(smoothProgress, [0, 1], [0, degrees]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ rotate }}
      className={cn(
        "pointer-events-none select-none drop-shadow-[0_12px_20px_rgba(28,24,21,0.22)] will-change-transform",
        className
      )}
    >
      {variant === "nimbu" ? <NimbuSliceSvg /> : null}
      {variant === "achaar-bowl" ? <AchaarBowlSvg /> : null}
      {variant === "chilli" ? <RedChilliSvg /> : null}
    </motion.div>
  );
}

function NimbuSliceSvg() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full">
      {/* Outer Galgal rind */}
      <circle cx="60" cy="60" r="56" fill="#E8B218" stroke="#C78A0E" strokeWidth="3" />
      {/* Pith */}
      <circle cx="60" cy="60" r="49" fill="#FFF7DC" />
      {/* Juicy segments */}
      <g fill="#F4C430">
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = i * 45;
          return (
            <path
              key={i}
              d="M60,60 L60,16 A44,44 0 0,1 89,27 Z"
              transform={`rotate(${angle} 60 60)`}
            />
          );
        })}
      </g>
      <circle cx="60" cy="60" r="6" fill="#FFF7DC" />
      {/* Tiny seeds */}
      <ellipse cx="68" cy="46" rx="2.2" ry="3.6" fill="#FFFDF5" transform="rotate(20 68 46)" />
      <ellipse cx="48" cy="69" rx="2.2" ry="3.6" fill="#FFFDF5" transform="rotate(-35 48 69)" />
    </svg>
  );
}

function AchaarBowlSvg() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full">
      {/* Ceramic bowl rim */}
      <circle cx="60" cy="60" r="55" fill="#F2E9DA" stroke="#D5C4AA" strokeWidth="4" />
      <circle cx="60" cy="60" r="46" fill="#9E1F1B" />
      {/* Mustard oil sheen & spice chunks */}
      <circle cx="60" cy="60" r="42" fill="#7A1411" opacity="0.55" />
      <circle cx="46" cy="48" r="9" fill="#D49622" opacity="0.8" />
      <circle cx="72" cy="45" r="7" fill="#C42B23" />
      <circle cx="68" cy="72" r="10" fill="#B5211B" />
      <circle cx="44" cy="70" r="7" fill="#E0A62E" />
      <circle cx="58" cy="58" r="6" fill="#F5E3B3" opacity="0.85" />
      {/* Mustard & nigella seeds */}
      <circle cx="53" cy="39" r="2" fill="#1C1815" />
      <circle cx="79" cy="60" r="2" fill="#1C1815" />
      <circle cx="57" cy="80" r="2" fill="#1C1815" />
      <circle cx="38" cy="58" r="2" fill="#1C1815" />
    </svg>
  );
}

function RedChilliSvg() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full">
      <path
        d="M28,84 C36,96 66,94 86,66 C98,49 100,32 90,26 C82,22 74,34 65,48 C54,65 36,72 28,84 Z"
        fill="#B81D18"
        stroke="#7A1411"
        strokeWidth="2.5"
      />
      <path
        d="M89,27 C95,20 101,14 106,16"
        fill="none"
        stroke="#223F2B"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M44,77 C56,70 68,58 76,43"
        fill="none"
        stroke="#E3544B"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}
