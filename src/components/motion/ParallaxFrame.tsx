"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  /** Vertical travel in pixels across the scroll range. */
  offset?: number;
}

/**
 * Scroll-linked parallax container for Himalayan food photography and editorial frames.
 */
export function ParallaxFrame({
  children,
  className,
  offset = 36,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
