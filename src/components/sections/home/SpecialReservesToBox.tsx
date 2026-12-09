"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { ScrollGarnish } from "@/components/motion/ScrollGarnish";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ProductCard } from "@/components/shop/ProductCard";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PRODUCTS_DATA } from "@/data/products";

/**
 * Unified scroll journey:
 * The center product from "Foraged & Small-Batch Reserves" travels down
 * with scroll directly into the open Pahadi Farm kraft box below,
 * which then folds its flaps shut with "Ready to Ship with Pahadi Farm".
 */
export function SpecialReservesToBox() {
  const containerRef = useRef<HTMLDivElement>(null);
  const specialItems = PRODUCTS_DATA.filter((p) => p.isSpecialCollection);
  const travelingProduct = specialItems[1] ?? specialItems[0];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.7,
  });

  // Travels from the center Reserves card down into the open kraft box below
  const jarY = useTransform(smooth, [0.12, 0.58, 0.72], [0, 380, 460]);
  const jarScale = useTransform(smooth, [0.12, 0.58, 0.72], [0.85, 0.7, 0.55]);
  const jarRotate = useTransform(smooth, [0.12, 0.4, 0.65], [0, -8, 0]);
  const jarOpacity = useTransform(smooth, [0.1, 0.2, 0.6, 0.74], [0, 1, 1, 0]);

  // Box flaps fold shut once the reserve jar lands inside
  const leftFlapRotate = useTransform(smooth, [0.56, 0.86], [-28, 86]);
  const rightFlapRotate = useTransform(smooth, [0.56, 0.86], [28, -86]);
  const topFlapScaleY = useTransform(smooth, [0.64, 0.92], [1, -0.95]);

  // Ready to Ship reveal
  const sealedOpacity = useTransform(smooth, [0.78, 0.95], [0, 1]);
  const sealedY = useTransform(smooth, [0.78, 0.95], [14, 0]);

  return (
    <div ref={containerRef} className="relative overflow-x-clip">
      {/* 1. Foraged & Small-Batch Reserves Section */}
      <section className="relative border-b border-parchment bg-cream py-20 sm:py-28">
        <ScrollGarnish
          variant="chilli"
          degrees={260}
          className="absolute top-10 right-6 z-10 hidden h-20 w-20 md:block lg:right-14"
        />

        <Container className="relative z-10 space-y-12">
          <ScrollReveal className="space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.22em] text-chilli uppercase">
              Our Special Pahadi Collection
            </p>
            <h2 className="font-display text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
              Foraged &amp; Small-Batch Reserves
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Limited-window Himalayan treasures — wild fiddlehead ferns, spring
              Buransh petals, and Kotgarh orchard plums.
            </p>
          </ScrollReveal>

          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {specialItems.map((product, index) => (
              <div key={product.id} className="relative h-full">
                <ScrollReveal delay={index * 0.1} className="h-full">
                  <ProductCard product={product} colorIndex={index + 1} />
                </ScrollReveal>

                {/* Traveling Reserve Jar emerging from the center card on scroll */}
                {index === 1 && travelingProduct ? (
                  <motion.div
                    style={{
                      y: jarY,
                      scale: jarScale,
                      rotate: jarRotate,
                      opacity: jarOpacity,
                    }}
                    className="pointer-events-none absolute top-16 left-1/2 z-30 h-44 w-44 -translate-x-1/2 overflow-hidden rounded-2xl border-2 border-ivory bg-ivory shadow-2xl will-change-transform sm:h-52 sm:w-52"
                  >
                    <Image
                      src={travelingProduct.image}
                      alt={travelingProduct.name}
                      fill
                      sizes="208px"
                      className="object-cover"
                    />
                  </motion.div>
                ) : null}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 2. Pahadi Farm Kraft Box Packing Section */}
      <section className="relative border-b border-parchment bg-ivory py-20 sm:py-28">
        <Container>
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-chilli uppercase">
              Packed Fresh To Order
            </p>
            <h2 className="mt-2 font-display text-4xl leading-tight font-semibold text-ink sm:text-5xl">
              Ready to Ship with Pahadi Farm
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-ink-muted">
              Your small-batch reserve jar settles straight into our cushioned,
              plastic-free kraft box — sealed fresh in Himachal.
            </p>
          </div>

          <div className="relative mx-auto flex max-w-xl flex-col items-center pt-6 pb-4">
            <div className="relative z-10 w-full max-w-md">
              {/* Top Lid Flap */}
              <motion.div
                style={{
                  scaleY: topFlapScaleY,
                  transformOrigin: "bottom center",
                }}
                className="relative z-10 mx-auto flex h-24 w-[86%] items-center justify-center rounded-t-md border-2 border-[#A67B4B] bg-[#D6AC7C] shadow-inner will-change-transform sm:h-28"
              >
                <span className="font-display text-xl font-bold tracking-wider text-[#2B1E12] uppercase sm:text-2xl">
                  Pahadi Farm
                </span>
              </motion.div>

              {/* Box Interior + Side Flaps + Front Wall */}
              <div className="relative mx-auto w-[86%]">
                <div className="relative flex h-20 items-end justify-around overflow-hidden border-x-2 border-[#8D6438] bg-[#6E4D29] px-6">
                  <div className="relative h-16 w-16 overflow-hidden rounded-t-lg border border-parchment bg-chilli/80">
                    <Image
                      src="/images/achaar-jar-hero.jpg"
                      alt="Pahadi Reserve Jar 1"
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-16 w-16 overflow-hidden rounded-t-lg border border-parchment bg-mustard/80">
                    <Image
                      src="/images/chutney-preserves.jpg"
                      alt="Pahadi Reserve Jar 2"
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Left & Right Folding Side Flaps */}
                <motion.div
                  style={{ rotate: leftFlapRotate, transformOrigin: "top right" }}
                  className="pointer-events-none absolute top-0 -left-14 z-30 h-20 w-14 rounded-l-sm border-2 border-[#9B7042] bg-[#C89B69] shadow-md will-change-transform sm:-left-16 sm:w-16"
                />
                <motion.div
                  style={{ rotate: rightFlapRotate, transformOrigin: "top left" }}
                  className="pointer-events-none absolute top-0 -right-14 z-30 h-20 w-14 rounded-r-sm border-2 border-[#9B7042] bg-[#C89B69] shadow-md will-change-transform sm:-right-16 sm:w-16"
                />

                {/* Front Kraft Box Wall */}
                <div className="relative z-30 flex h-44 flex-col items-center justify-center border-2 border-[#9B7042] bg-[#CFA372] px-6 text-center shadow-[0_22px_35px_-12px_rgba(28,24,21,0.35)] sm:h-48">
                  <p className="font-display text-2xl font-bold tracking-tight text-[#2B1E12] sm:text-3xl">
                    Ready to Ship with Pahadi Farm
                  </p>
                  <p className="mt-1.5 text-xs font-semibold tracking-[0.2em] text-[#4B351E] uppercase">
                    Good Food. Honest Taste.
                  </p>
                </div>
              </div>
            </div>

            {/* Sealed Confirmation & CTA */}
            <motion.div
              style={{ opacity: sealedOpacity, y: sealedY }}
              className="mt-10 flex flex-col items-center gap-4 text-center"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-forest/30 bg-forest/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-forest uppercase">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Sealed &amp; Ready to Ship with Pahadi Farm
              </span>

              <LinkButton href="/shop" variant="primary" size="lg">
                Build Your 3-Jar Box
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </motion.div>
          </div>
        </Container>
      </section>
    </div>
  );
}
