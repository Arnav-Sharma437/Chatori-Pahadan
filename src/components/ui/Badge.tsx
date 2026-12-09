import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeTone = "mustard" | "chilli" | "forest" | "cream";

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  mustard: "bg-mustard-soft text-ink border-mustard/30",
  chilli: "bg-chilli/10 text-chilli border-chilli/25",
  forest: "bg-forest/10 text-forest border-forest/25",
  cream: "bg-cream text-ink-muted border-parchment",
};

export function Badge({ children, tone = "cream", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide uppercase",
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
