"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Check, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PopMarquee, PopStarburst } from "@/components/ui/PopArt";
import { SIGNATURE_JAR } from "@/data/products";
import { cn } from "@/lib/cn";
import { formatINR } from "@/utils/format";

/**
 * Hero Banner (compact height) -> HimSwad Brand Intro -> Signature Product Section
 * where the product jar travels smoothly down from above and fixes into its product slot.
 */
export function HeroToProductShowcase() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ["start start", "center 55%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.65,
  });

  // Travels smoothly from the intro / upper zone down into the Signature Product slot
  const boxY = useTransform(smoothProgress, [0, 0.78, 1], [-380, -85, 0]);
  const boxScale = useTransform(smoothProgress, [0, 0.82, 1], [0.76, 0.94, 1]);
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
      {/* 1. Taller Full-Width Clean Hero Banner */}
      <section className="relative w-full bg-ivory">
        <Link
          href="/shop"
          aria-label="Shop New From The Himalayas"
          className="block w-full"
        >
          <div className="relative h-[360px] w-full overflow-hidden sm:h-[480px] lg:h-[600px] xl:h-[640px]">
            <Image
              src="/images/hero-banner-lemon.png"
              alt="New from the Himalayas — HimSwad small-batch mountain provisions"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </Link>
      </section>

      {/* Continuous Scroll Icon Marquee right below Hero Banner */}
      <PopMarquee />

      {/* 2. HimSwad Brand Intro Strip */}
      <section className="border-b border-parchment bg-cream/65 py-12 sm:py-16">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.22em] text-chilli uppercase">
                Welcome to HimSwad · Himachal Pradesh
              </p>
              <h1 className="font-display text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
                Wild, Pure &amp; Sun-Cured in the High Valleys
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                At HimSwad, every jar is crafted in small batches by women-led
                mountain kitchens in Kangra, Kullu, and Kinnaur — using
                cold-pressed Kachi Ghani mustard oil and zero synthetic
                preservatives.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-parchment pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <p className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                  21 Days
                </p>
                <p className="mt-0.5 text-xs font-medium text-ink-muted">
                  Terrace Sun Cure
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                  100%
                </p>
                <p className="mt-0.5 text-xs font-medium text-ink-muted">
                  Kachi Ghani Oil
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-chilli sm:text-3xl">
                  Zero
                </p>
                <p className="mt-0.5 text-xs font-medium text-ink-muted">
                  Artificial Vinegar
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Signature Product Section — Jar from above settles into its product slot */}
      <section className="relative border-b border-parchment bg-ivory py-20 sm:py-28">
        <Container className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="glass-cream relative mx-auto aspect-square w-full max-w-md rounded-3xl border border-parchment p-5 shadow-lg">
                <PopStarburst
                  label="21-Day"
                  sublabel="Sun Cure"
                  tone="forest"
                  className="absolute -top-7 -right-5 z-30 -rotate-6"
                />
                <motion.div
                  style={{
                    y: boxY,
                    scale: boxScale,
                    rotate: boxRotate,
                  }}
                  className="relative z-20 h-full w-full overflow-hidden rounded-2xl border border-parchment bg-ivory shadow-xl will-change-transform"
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
    </div>
  );
}
