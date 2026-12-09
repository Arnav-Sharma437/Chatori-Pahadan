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
 * Reserves section followed by the Pahadi Farm Kraft Box section.
 * A clean isolated jar glides down from above the box, visibly drops
 * inside behind the front kraft wall, and the box flaps fold shut.
 */
export function SpecialReservesToBox() {
  const boxStageRef = useRef<HTMLDivElement>(null);
  const specialItems = PRODUCTS_DATA.filter((p) => p.isSpecialCollection);

  const { scrollYProgress } = useScroll({
    target: boxStageRef,
    offset: ["start end", "center center"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 22,
    mass: 0.7,
  });

  // Jar glides cleanly from above the open box straight down INSIDE the box mouth
  const jarY = useTransform(smooth, [0, 0.58, 0.75], [-190, 20, 115]);
  const jarScale = useTransform(smooth, [0, 0.58, 0.75], [1, 0.86, 0.76]);
  const jarRotate = useTransform(smooth, [0, 0.35, 0.6], [-8, 3, 0]);
  const jarOpacity = useTransform(smooth, [0, 0.12, 0.65, 0.78], [0, 1, 1, 0]);

  // Box flaps fold closed after the jar is inside
  const leftFlapRotate = useTransform(smooth, [0.58, 0.88], [-28, 86]);
  const rightFlapRotate = useTransform(smooth, [0.58, 0.88], [28, -86]);
  const topFlapScaleY = useTransform(smooth, [0.66, 0.94], [1, -0.95]);

  // Ready to Ship confirmation
  const sealedOpacity = useTransform(smooth, [0.8, 0.96], [0, 1]);
  const sealedY = useTransform(smooth, [0.8, 0.96], [14, 0]);

  return (
    <>
      {/* 1. Foraged & Small-Batch Reserves Section (Clean, Unobstructed Cards) */}
      <section className="relative overflow-x-clip border-b border-parchment bg-cream py-20 sm:py-28">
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

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {specialItems.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 0.1} className="h-full">
                <ProductCard product={product} colorIndex={index + 1} />
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 2. Pahadi Farm Kraft Box Packing Section */}
      <section
        ref={boxStageRef}
        className="relative overflow-x-clip border-b border-parchment bg-ivory py-24 sm:py-32"
      >
        <Container>
          <div className="mb-16 text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-chilli uppercase">
              Packed Fresh To Order
            </p>
            <h2 className="mt-2 font-display text-4xl leading-tight font-semibold text-ink sm:text-5xl">
              Ready to Ship with Pahadi Farm
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-ink-muted">
              Watch our small-batch jar drop straight into our cushioned kraft
              box and seal for dispatch.
            </p>
          </div>

          <div className="relative mx-auto flex max-w-xl flex-col items-center pt-20 pb-4">
            <div className="relative w-full max-w-md">
              {/* Top Lid Flap (z-10 behind jar while open) */}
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

              {/* Isolated Single Jar (z-20: sits in front of open back/lid, drops behind z-30 front wall!) */}
              <motion.div
                style={{
                  y: jarY,
                  scale: jarScale,
                  rotate: jarRotate,
                  opacity: jarOpacity,
                }}
                className="pointer-events-none absolute -top-10 left-1/2 z-20 h-44 w-44 -translate-x-1/2 will-change-transform sm:h-52 sm:w-52"
              >
                <Image
                  src="/images/achaar-jar-hero.jpg"
                  alt="Pahadi Farm Achaar Jar entering box"
                  fill
                  sizes="208px"
                  className="object-contain mix-blend-multiply drop-shadow-xl"
                />
              </motion.div>

              {/* Box Interior + Side Flaps + Front Wall */}
              <div className="relative mx-auto w-[86%]">
                {/* Inner dark recess (z-10) */}
                <div className="relative z-10 flex h-20 items-end justify-around overflow-hidden border-x-2 border-[#8D6438] bg-[#6E4D29] px-6">
                  <div className="relative h-14 w-14 overflow-hidden rounded-t-lg border border-parchment bg-chilli/80">
                    <Image
                      src="/images/hero-himalayan-pantry.jpg"
                      alt="Pahadi Reserve Jar 1"
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-14 w-14 overflow-hidden rounded-t-lg border border-parchment bg-mustard/80">
                    <Image
                      src="/images/chutney-preserves.jpg"
                      alt="Pahadi Reserve Jar 2"
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Left & Right Folding Side Flaps (z-30) */}
                <motion.div
                  style={{ rotate: leftFlapRotate, transformOrigin: "top right" }}
                  className="pointer-events-none absolute top-0 -left-14 z-30 h-20 w-14 rounded-l-sm border-2 border-[#9B7042] bg-[#C89B69] shadow-md will-change-transform sm:-left-16 sm:w-16"
                />
                <motion.div
                  style={{ rotate: rightFlapRotate, transformOrigin: "top left" }}
                  className="pointer-events-none absolute top-0 -right-14 z-30 h-20 w-14 rounded-r-sm border-2 border-[#9B7042] bg-[#C89B69] shadow-md will-change-transform sm:-right-16 sm:w-16"
                />

                {/* Front Kraft Box Wall (z-30: jar visibly slides behind this wall into the box!) */}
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
    </>
  );
}
