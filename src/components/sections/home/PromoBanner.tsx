"use client";

import { ArrowRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PopStarburst } from "@/components/ui/PopArt";

export function PromoBanner() {
  const [copied, setCopied] = useState(false);

  async function handleCopyCode() {
    try {
      await navigator.clipboard.writeText("PAHADI10");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
    }
  }

  return (
    <section className="bg-halftone-pop relative w-full overflow-hidden border-t-2 border-ink bg-chilli py-16 text-ivory sm:py-20">
      <Container className="relative z-10">
        <ScrollReveal>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex items-center gap-6">
              <PopStarburst
                label="10% OFF"
                sublabel="PAHADI10"
                tone="mustard"
                className="hidden shrink-0 -rotate-6 sm:inline-flex"
              />
              <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-[0.22em] text-mustard-soft uppercase">
                First Pantry Box Offer
              </p>

              <h2 className="font-display text-3xl leading-tight font-semibold sm:text-5xl">
                Pick Any 3 Mountain Jars &amp; Get 10% Off
              </h2>

              <p className="text-base leading-relaxed text-ivory/85">
                Free pan-India shipping on orders above ₹999.
              </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-mustard-soft/50 bg-chilli-dark px-6 py-3.5 text-xs font-semibold tracking-wider text-mustard-soft uppercase transition-colors hover:bg-forest"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Copied PAHADI10
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Code: PAHADI10
                  </>
                )}
              </button>

              <LinkButton href="/shop" variant="mustard" size="lg">
                Shop Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
