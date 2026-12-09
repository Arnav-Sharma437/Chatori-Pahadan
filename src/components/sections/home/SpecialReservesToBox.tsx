"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ScrollGarnish } from "@/components/motion/ScrollGarnish";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ProductCard } from "@/components/shop/ProductCard";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PRODUCTS_DATA } from "@/data/products";

interface RectMetrics {
  top: number;
  left: number;
  width: number;
  height: number;
  deltaX: number;
  deltaY: number;
}

/**
 * Reserves section + Pahadi Farm Kraft Box section:
 * Measures the exact pixel position of the 3rd product card's jar image
 * and animates that jar out of the card, down along a smooth arc directly
 * into the open Pahadi Farm kraft box mouth, before folding the box flaps shut.
 */
export function SpecialReservesToBox() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const thirdCardRef = useRef<HTMLDivElement>(null);
  const boxMouthRef = useRef<HTMLDivElement>(null);

  const [metrics, setMetrics] = useState<RectMetrics>({
    top: 220,
    left: 600,
    width: 240,
    height: 240,
    deltaX: -260,
    deltaY: 540,
  });

  const specialItems = PRODUCTS_DATA.filter((p) => p.isSpecialCollection);
  const travelingProduct = specialItems[2] ?? specialItems[0];

  useEffect(() => {
    function measure() {
      const root = journeyRef.current;
      const card = thirdCardRef.current;
      const mouth = boxMouthRef.current;
      if (!root || !card || !mouth) return;

      const imgEl = card.querySelector("img") ?? card;
      const rootRect = root.getBoundingClientRect();
      const imgRect = imgEl.getBoundingClientRect();
      const mouthRect = mouth.getBoundingClientRect();

      const srcCenterX = imgRect.left + imgRect.width / 2;
      const srcCenterY = imgRect.top + imgRect.height / 2;
      const dstCenterX = mouthRect.left + mouthRect.width / 2;
      const dstCenterY = mouthRect.top + mouthRect.height / 2;

      setMetrics({
        top: imgRect.top - rootRect.top,
        left: imgRect.left - rootRect.left,
        width: imgRect.width,
        height: imgRect.height,
        deltaX: dstCenterX - srcCenterX,
        deltaY: dstCenterY - srcCenterY,
      });
    }

    measure();
    window.addEventListener("resize", measure);
    const timer = window.setTimeout(measure, 300);
    return () => {
      window.removeEventListener("resize", measure);
      window.clearTimeout(timer);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.7,
  });

  // Travels directly from the 3rd card's image -> curved arc -> inside the box mouth
  const jarX = useTransform(
    smooth,
    [0.05, 0.35, 0.62, 0.75],
    [0, metrics.deltaX * 0.35, metrics.deltaX, metrics.deltaX]
  );
  const jarY = useTransform(
    smooth,
    [0.05, 0.35, 0.62, 0.75],
    [0, metrics.deltaY * 0.42, metrics.deltaY, metrics.deltaY + 95]
  );
  const jarScale = useTransform(smooth, [0.05, 0.62, 0.75], [1, 0.48, 0.4]);
  const jarRotate = useTransform(smooth, [0.05, 0.35, 0.62], [0, -10, 0]);
  const jarOpacity = useTransform(
    smooth,
    [0.02, 0.08, 0.66, 0.76],
    [0, 1, 1, 0]
  );

  // Box flaps fold completely shut once the jar drops inside
  const leftFlapRotate = useTransform(smooth, [0.64, 0.9], [0, 118]);
  const rightFlapRotate = useTransform(smooth, [0.64, 0.9], [0, -118]);
  const topFlapRotateX = useTransform(smooth, [0.7, 0.96], [0, 175]);

  // Sealed confirmation & CTA
  const sealedOpacity = useTransform(smooth, [0.84, 0.98], [0, 1]);
  const sealedY = useTransform(smooth, [0.84, 0.98], [16, 0]);

  return (
    <div ref={journeyRef} className="relative overflow-x-clip">
      {/* Traveling Jar emerging directly from the 3rd card's image */}
      {travelingProduct ? (
        <motion.div
          style={{
            top: metrics.top,
            left: metrics.left,
            width: metrics.width,
            height: metrics.height,
            x: jarX,
            y: jarY,
            scale: jarScale,
            rotate: jarRotate,
            opacity: jarOpacity,
          }}
          className="pointer-events-none absolute z-20 overflow-hidden rounded-2xl shadow-2xl will-change-transform"
        >
          <Image
            src={travelingProduct.image}
            alt={travelingProduct.name}
            fill
            sizes="320px"
            className="object-cover"
          />
        </motion.div>
      ) : null}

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
              <div
                key={product.id}
                ref={index === 2 ? thirdCardRef : undefined}
                className="h-full"
              >
                <ScrollReveal delay={index * 0.1} className="h-full">
                  <ProductCard product={product} colorIndex={index + 1} />
                </ScrollReveal>
              </div>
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
              Scroll to watch our Kullu Lingri jar leave its card above, drop
              into the Pahadi Farm box, and seal for dispatch.
            </p>
          </div>

          <div className="relative mx-auto flex max-w-2xl flex-col items-center pt-6 pb-4">
            <div
              className="relative w-full max-w-[440px]"
              style={{ perspective: "1100px" }}
            >
              {/* Top Lid Flap (z-10 behind jar while open, folds 175deg to close) */}
              <motion.div
                style={{
                  rotateX: topFlapRotateX,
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
                {/* Open Box Mouth Target (z-10) */}
                <div
                  ref={boxMouthRef}
                  className="relative z-10 flex h-20 items-end justify-around overflow-hidden border-x-2 border-[#8D6438] bg-[#5E4122] px-6"
                >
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

                {/* Left & Right Folding Side Flaps (z-30) */}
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
