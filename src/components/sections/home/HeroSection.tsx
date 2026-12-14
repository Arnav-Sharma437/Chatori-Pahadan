"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles, Sun } from "lucide-react";
import Image from "@/components/ui/AppImage";
import { ParallaxFrame } from "@/components/motion/ParallaxFrame";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-parchment bg-ivory pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[460px] w-[460px] rounded-full bg-mustard-soft/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[380px] w-[380px] rounded-full bg-chilli/8 blur-3xl"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-7 lg:col-span-6"
          >
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="mustard">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Heirloom Himachali Pantry
              </Badge>
              <span className="font-mono text-xs tracking-[0.18em] text-forest uppercase">
                Kangra · Kullu · Kinnaur
              </span>
            </div>

            <h1 className="font-display text-5xl leading-[0.98] font-semibold tracking-tight text-ink sm:text-6xl lg:text-[5.15rem]">
              Wild Mountain{" "}
              <span className="italic text-chilli">Spice,</span>{" "}
              <span className="block">Sun-Cured in Glass.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Small-batch Pahadi achaars, tangy Kinnauri orchard chutneys, and
              stone-ground mountain masalas — handcrafted in Himachal Pradesh
              with cold-pressed mustard oil and zero shortcuts.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <LinkButton href="/shop" variant="primary" size="lg">
                Shop the Pantry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="#our-story" variant="outline" size="lg">
                Our Himachal Story
              </LinkButton>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-parchment pt-6 sm:max-w-lg">
              <div>
                <p className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                  21 Days
                </p>
                <p className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                  Himalayan Sun Cure
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                  100%
                </p>
                <p className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                  Kachi Ghani Oil
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                  0%
                </p>
                <p className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                  Synthetic Vinegar
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <ParallaxFrame
              offset={24}
              className="relative rounded-[2rem] border border-parchment bg-cream p-3 shadow-xl sm:p-4"
            >
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/images/hero-himalayan-pantry.jpg"
                  alt="Artisanal Himachali achaar jars, dried red chillies, and golden mustard oil spread"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-ivory">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-mustard-soft uppercase">
                      Winter Harvest · Batch 04
                    </p>
                    <p className="font-display text-2xl font-semibold">
                      Hand-pounded &amp; Sun-Aged
                    </p>
                  </div>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mustard text-ink shadow-md">
                    <Sun className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </ParallaxFrame>
          </motion.div>
        </div>

        <div className="mt-12 flex items-center justify-center lg:mt-16">
          <a
            href="#signature-jar-journey"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-forest uppercase transition-colors hover:text-chilli"
          >
            <span>Scroll to Unseal Our Signature Jar</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
