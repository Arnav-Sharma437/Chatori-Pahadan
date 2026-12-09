"use client";

import { ArrowRight, Check, Copy, Gift } from "lucide-react";
import { useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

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
    <section className="bg-ivory py-16 sm:py-24">
      <Container>
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[2.25rem] bg-chilli px-6 py-12 text-ivory shadow-xl sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-mustard/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-forest/35 blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-mustard px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-ink uppercase">
                  <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                  First Pantry Box Offer
                </span>

                <h2 className="font-display text-4xl leading-tight font-semibold sm:text-5xl">
                  Curate Any 3 Mountain Jars &amp; Enjoy 10% Off + Free Shipping.
                </h2>

                <p className="text-base leading-relaxed text-ivory/85">
                  Mix and match sun-cured achaars, Kinnauri chutneys, and Timur
                  salts — packed in cushioned, plastic-free gift boxes.
                </p>
              </div>

              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-mustard-soft/50 bg-chilli-dark px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-mustard-soft uppercase transition-colors hover:bg-forest"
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
                  Build Your Box
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
