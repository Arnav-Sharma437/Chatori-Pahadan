"use client";

import { ArrowRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { FlowingWave } from "@/components/motion/FlowingWave";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PopStarburst } from "@/components/ui/PopArt";
import { useStorefront } from "@/components/store/StorefrontProvider";

export function PromoBanner() {
  const [copied, setCopied] = useState(false);
  const { offer } = useStorefront();
  const code = offer?.code ?? "";
  const label = offer ? (offer.type === "percent" ? `${offer.value}% Off` : `₹${offer.value} Off`) : "Offers";

  async function handleCopyCode() {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
    }
  }

  return (
    <section className="relative w-full overflow-hidden bg-ivory">
      {/* Seamless wave into Chilli Red Promo */}
      <FlowingWave fillClass="text-chilli" duration={22} />

      <div className="bg-chilli py-14 text-ivory sm:py-20">
        <Container>
          <ScrollReveal>
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-12">
              <div className="flex items-center gap-6">
                <PopStarburst
                  label={label}
                  sublabel={code}
                  tone="mustard"
                  className="hidden shrink-0 -rotate-6 sm:inline-flex"
                />

                <div className="max-w-xl space-y-2.5">
                  <p className="text-xs font-semibold tracking-[0.22em] text-mustard-soft uppercase">
                    First Pantry Box Offer
                  </p>

                  <h2 className="font-display text-3xl leading-tight font-semibold sm:text-5xl">
                    Pick Any 3 Mountain Jars &amp; Get 10% Off
                  </h2>

                  <p className="text-sm leading-relaxed text-ivory/85 sm:text-base">
                    Free pan-India shipping on orders above ₹999.
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3.5 sm:flex-nowrap">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-mustard-soft/60 bg-chilli-dark px-6 py-3.5 text-xs font-semibold tracking-wider whitespace-nowrap text-mustard-soft uppercase transition-colors hover:bg-forest"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Copied {code}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      {code ? `Code: ${code}` : "No active coupon"}
                    </>
                  )}
                </button>

                <LinkButton
                  href="/shop"
                  variant="mustard"
                  size="lg"
                  className="whitespace-nowrap"
                >
                  Shop Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </div>

      {/* Seamless wave into Forest Green Footer */}
      <div className="bg-chilli">
        <FlowingWave fillClass="text-forest" duration={24} />
      </div>
    </section>
  );
}
