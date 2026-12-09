"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Check, Plus } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HimalayanBackdrop } from "@/components/ui/HimalayanBackdrop";
import { PopMarquee, PopStarburst } from "@/components/ui/PopArt";
import { SIGNATURE_JAR } from "@/data/products";
import { cn } from "@/lib/cn";
import { formatINR } from "@/utils/format";

/**
 * Combined Hero + Signature Product section.
 * A product box/jar originates in the full-bleed Hero banner above,
 * travels downward with scroll, and settles directly into its product image
 * slot in the section below.
 */
export function HeroToProductShowcase() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ["start start", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.65,
  });

  // Travels from the hero banner above down into the product image slot below
  const boxY = useTransform(smoothProgress, [0, 0.85, 1], [-320, -40, 0]);
  const boxScale = useTransform(smoothProgress, [0, 0.85, 1], [0.78, 0.96, 1]);
  const boxRotate = useTransform(smoothProgress, [0, 0.75, 1], [-8, 2, 0]);

  const activeVariant =
    SIGNATURE_JAR.variants[selectedVariantIdx] ?? SIGNATURE_JAR.variants[0];

  function handleAddSignatureJar() {
    addItem({
      productId: SIGNATURE_JAR.id,
      slug: SIGNATURE_JAR.slug,
      name: SIGNATURE_JAR.name,
      image: SIGNATURE_JAR.image,
      weight: activeVariant.weight,
      price: activeVariant.price,
      quantity: 1,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <div ref={showcaseRef} className="relative overflow-x-clip">
      {/* 1. Full-Bleed Clean Hero Banner */}
      <section className="relative flex min-h-[76vh] w-full items-center sm:min-h-[82vh]">
        <Image
          src="/images/hero-himalayan-pantry.jpg"
          alt="Chatori Pahadan artisanal Himachali food spread"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/45 to-ink/15"
        />

        <Container className="relative z-10 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="glass-dark max-w-2xl space-y-6 rounded-3xl p-7 text-ivory sm:p-10"
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-mustard-soft uppercase">
              Chatori Pahadan · Himachal Pradesh
            </p>

            <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Sun-Cured Flavours of the Himalayas
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-ivory/85 sm:text-lg">
              Small-batch Pahadi achaars, mountain chutneys, and heirloom
              spices crafted in Kangra and Kullu.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <LinkButton href="/shop" variant="primary" size="lg">
                Shop All Jars
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton
                href="/categories"
                variant="mustard"
                size="lg"
              >
                Explore Categories
              </LinkButton>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* 2. Signature Product Section — Box from above lands here as Product Image */}
      <section className="relative border-b border-parchment bg-ivory py-20 sm:py-28">
        <HimalayanBackdrop variant="peaks" />
        <Container className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Target Product Image Slot */}
            <div className="lg:col-span-5">
              <div className="bg-halftone-mustard glass-cream relative mx-auto aspect-square w-full max-w-md rounded-2xl border-2 border-ink p-5 shadow-[8px_8px_0px_#1c1815]">
                <PopStarburst
                  label="21-DAY"
                  sublabel="SUN CURE"
                  tone="mustard"
                  className="absolute -top-8 -right-6 z-30 -rotate-6"
                />
                <motion.div
                  style={{
                    y: boxY,
                    scale: boxScale,
                    rotate: boxRotate,
                  }}
                  className="relative z-20 h-full w-full overflow-hidden rounded-xl border border-parchment bg-ivory shadow-2xl will-change-transform"
                >
                  <Image
                    src={SIGNATURE_JAR.image}
                    alt={SIGNATURE_JAR.name}
                    fill
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover"
                  />
                </motion.div>
              </div>
            </div>

            {/* Clean Product Details */}
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-[0.2em] text-chilli uppercase">
                  Signature Batch · {SIGNATURE_JAR.origin}
                </p>

                <h2 className="font-display text-3xl leading-tight font-semibold text-ink sm:text-5xl">
                  {SIGNATURE_JAR.name}
                </h2>

                <p className="max-w-xl text-base leading-relaxed text-ink-muted">
                  {SIGNATURE_JAR.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 border-y border-parchment py-5">
                <div>
                  <p className="text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Select Weight
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    {SIGNATURE_JAR.variants.map((variant, idx) => (
                      <button
                        key={variant.weight}
                        type="button"
                        onClick={() => setSelectedVariantIdx(idx)}
                        className={cn(
                          "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                          idx === selectedVariantIdx
                            ? "border-forest bg-forest text-ivory"
                            : "border-parchment bg-cream/60 text-ink-muted hover:border-forest/40 hover:text-ink"
                        )}
                      >
                        {variant.weight}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Price
                  </p>
                  <p className="mt-1.5 font-display text-3xl font-semibold text-ink">
                    {formatINR(activeVariant.price)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleAddSignatureJar}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-xs font-semibold tracking-wider uppercase transition-colors",
                    added
                      ? "bg-forest text-ivory"
                      : "bg-chilli text-ivory hover:bg-chilli-dark"
                  )}
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add to Cart · {formatINR(activeVariant.price)}
                    </>
                  )}
                </button>

                <LinkButton href="/shop" variant="outline" size="lg">
                  View Full Pantry
                </LinkButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <PopMarquee />
    </div>
  );
}
