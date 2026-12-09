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
 * Reserves section + Pahadi Farm Kraft Box section:
 * As you scroll from the 3rd Reserves card (Kullu Lingri on the right),
 * the jar travels diagonally down and left straight into the open
 * Pahadi Farm kraft box, slides behind the front wall, and the box
 * flaps fold completely shut to seal the box.
 */
export function SpecialReservesToBox() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const specialItems = PRODUCTS_DATA.filter((p) => p.isSpecialCollection);

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 22,
    mass: 0.7,
  });

  // 1. Jar leaves the 3rd card (right column) and arcs down into the centered box below
  const jarX = useTransform(smooth, [0.08, 0.56], [260, 0]);
  const jarY = useTransform(smooth, [0.08, 0.52, 0.68], [-340, 20, 145]);
  const jarScale = useTransform(smooth, [0.08, 0.52, 0.68], [0.92, 0.78, 0.68]);
  const jarRotate = useTransform(smooth, [0.08, 0.35, 0.58], [10, -8, 0]);
  const jarOpacity = useTransform(smooth, [0.04, 0.14, 0.62, 0.72], [0, 1, 1, 0]);

  // 2. Box flaps fold completely shut once the jar is inside (0.60 -> 0.90)
  const leftFlapRotate = useTransform(smooth, [0.6, 0.88], [0, 118]);
  const rightFlapRotate = useTransform(smooth, [0.6, 0.88], [0, -118]);
  const topFlapRotateX = useTransform(smooth, [0.68, 0.94], [0, 175]);
  const topFlapOpacity = useTransform(smooth, [0.68, 0.94], [1, 0.98]);

  // 3. Sealed badge & CTA
  const sealedOpacity = useTransform(smooth, [0.84, 0.98], [0, 1]);
  const sealedY = useTransform(smooth, [0.84, 0.98], [16, 0]);

  return (
    <div ref={journeyRef} className="relative overflow-x-clip">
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
      <section className="relative border-b border-parchment bg-ivory py-24 sm:py-32">
        <Container>
          <div className="mb-16 text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-chilli uppercase">
              Packed Fresh To Order
            </p>
            <h2 className="mt-2 font-display text-4xl leading-tight font-semibold text-ink sm:text-5xl">
              Ready to Ship with Pahadi Farm
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-ink-muted">
              Scroll to watch our Kullu Lingri jar leave the shelf, drop into
              the Pahadi Farm box, and seal for dispatch.
            </p>
          </div>

          <div className="relative mx-auto flex max-w-2xl flex-col items-center pt-10 pb-4">
            {/* Kraft Box Assembly */}
            <div className="relative w-full max-w-[440px]" style={{ perspective: "1100px" }}>
              {/* Traveling Jar (from 3rd card on right down into open box mouth) */}
              <motion.div
                style={{
                  x: jarX,
                  y: jarY,
                  scale: jarScale,
                  rotate: jarRotate,
                  opacity: jarOpacity,
                }}
                className="pointer-events-none absolute -top-8 left-1/2 z-20 h-44 w-36 -translate-x-1/2 overflow-hidden rounded-[26px] border-2 border-ink/20 bg-chilli-dark shadow-2xl will-change-transform sm:h-48 sm:w-40"
              >
                <Image
                  src="/images/achaar-jar-hero.jpg"
                  alt="Kullu Lingri Achaar Jar"
                  fill
                  sizes="160px"
                  className="scale-125 object-cover object-center"
                />
              </motion.div>

              {/* Top Lid Flap (folds forward 175deg to close top of box) */}
              <motion.div
                style={{
                  rotateX: topFlapRotateX,
                  opacity: topFlapOpacity,
                  transformOrigin: "bottom center",
                }}
                className="relative z-10 mx-auto flex h-24 w-[82%] items-center justify-center border-2 border-[#9B7042] bg-[#D6AC7C] shadow-inner will-change-transform sm:h-28"
              >
                <span className="font-display text-xl font-bold tracking-wider text-[#2B1E12] uppercase sm:text-2xl">
                  Pahadi Farm
                </span>
              </motion.div>

              {/* Box Body & Side Flaps */}
              <div className="relative mx-auto w-[82%]">
                {/* Open Box Interior Recess (z-10) */}
                <div className="relative z-10 flex h-20 items-end justify-around overflow-hidden border-x-2 border-[#8D6438] bg-[#5E4122] px-6">
                  <div className="relative h-14 w-14 overflow-hidden rounded-t-xl border border-parchment/40">
                    <Image
                      src="/images/hero-himalayan-pantry.jpg"
                      alt="Pahadi Reserve Jar 1"
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-14 w-14 overflow-hidden rounded-t-xl border border-parchment/40">
                    <Image
                      src="/images/chutney-preserves.jpg"
                      alt="Pahadi Reserve Jar 2"
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Left & Right Folding Side Flaps (z-35) */}
                <motion.div
                  style={{ rotate: leftFlapRotate, transformOrigin: "top right" }}
                  className="pointer-events-none absolute top-0 -left-14 z-30 h-20 w-14 border-2 border-[#9B7042] bg-[#C89B69] shadow-md will-change-transform sm:-left-16 sm:w-16"
                />
                <motion.div
                  style={{ rotate: rightFlapRotate, transformOrigin: "top left" }}
                  className="pointer-events-none absolute top-0 -right-14 z-30 h-20 w-14 border-2 border-[#9B7042] bg-[#C89B69] shadow-md will-change-transform sm:-right-16 sm:w-16"
                />

                {/* Front Kraft Box Wall (z-30: jar visibly slides behind this wall!) */}
                <div className="relative z-30 flex h-44 flex-col items-center justify-center border-2 border-[#9B7042] bg-[#CFA372] px-6 text-center shadow-[0_24px_38px_-14px_rgba(28,24,21,0.38)] sm:h-48">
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
                Box Sealed &amp; Ready to Ship with Pahadi Farm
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
