"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "@/components/ui/AppImage";
import { useRef } from "react";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/**
 * Scroll-choreographed box-packing section:
 * A jar descends from the product cards above, drops into an open
 * Pahadi Farm kraft box, and the side & top flaps fold closed as you scroll.
 */
export function BoxPackingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.7,
  });

  // Phase 1 (0 -> 0.55): Jar descends from product cards above into the open box
  const jarY = useTransform(smooth, [0, 0.52, 0.75], [-240, 20, 75]);
  const jarScale = useTransform(smooth, [0, 0.52, 0.75], [0.95, 0.76, 0.65]);
  const jarRotate = useTransform(smooth, [0, 0.45, 0.65], [-8, 3, 0]);
  const jarOpacity = useTransform(smooth, [0, 0.6, 0.78], [1, 1, 0]);

  // Phase 2 (0.52 -> 0.92): Left, right, and top box flaps fold closed
  const leftFlapRotate = useTransform(smooth, [0.5, 0.85], [-28, 86]);
  const rightFlapRotate = useTransform(smooth, [0.5, 0.85], [28, -86]);
  const topFlapScaleY = useTransform(smooth, [0.62, 0.94], [1, -0.95]);
  const topFlapOpacity = useTransform(smooth, [0.62, 0.94], [1, 0.96]);

  // Phase 3 (0.8 -> 1): Sealed stamp & CTA reveal
  const sealedOpacity = useTransform(smooth, [0.78, 0.96], [0, 1]);
  const sealedY = useTransform(smooth, [0.78, 0.96], [16, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip border-b border-parchment bg-ivory py-24 sm:py-32"
    >
      <Container>
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-chilli uppercase">
            Packed Fresh To Order
          </p>
          <h2 className="mt-2 font-display text-4xl leading-tight font-semibold text-ink sm:text-5xl">
            From Our Hills Into Your Pahadi Box
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-ink-muted">
            Every jar is cushioned in plastic-free kraft boxes and sealed fresh
            in Himachal before heading to your kitchen.
          </p>
        </div>

        {/* Interactive Scroll Box Stage */}
        <div className="relative mx-auto flex max-w-xl flex-col items-center pt-16 pb-6">
          {/* Descending Jar entering from the upper product cards */}
          <motion.div
            style={{
              y: jarY,
              scale: jarScale,
              rotate: jarRotate,
              opacity: jarOpacity,
            }}
            className="relative z-20 mb-[-40px] h-40 w-40 overflow-hidden rounded-2xl border border-parchment bg-ivory shadow-xl will-change-transform sm:h-48 sm:w-48"
          >
            <Image
              src="/images/achaar-jar-hero.jpg"
              alt="Pahadi Farm Achaar Jar"
              fill
              sizes="192px"
              className="object-cover"
            />
          </motion.div>

          {/* Kraft Shipping Box */}
          <div className="relative z-10 w-full max-w-md pt-6">
            {/* Top Lid Flap */}
            <motion.div
              style={{
                scaleY: topFlapScaleY,
                opacity: topFlapOpacity,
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
              {/* Inner dark recess showing 2 tucked jars already inside */}
              <div className="relative flex h-20 items-end justify-around overflow-hidden border-x-2 border-[#8D6438] bg-[#6E4D29] px-6">
                <div className="relative h-16 w-16 overflow-hidden rounded-t-lg border border-parchment bg-chilli/80">
                  <Image
                    src="/images/hero-himalayan-pantry.jpg"
                    alt="Pahadi Jar 1"
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-16 w-16 overflow-hidden rounded-t-lg border border-parchment bg-mustard/80">
                  <Image
                    src="/images/chutney-preserves.jpg"
                    alt="Pahadi Jar 2"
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
                  Good Food. Honest Taste.
                </p>
                <p className="mt-1.5 text-xs font-semibold tracking-[0.2em] text-[#4B351E] uppercase">
                  Handpacked in Himachal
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
              Box Sealed &amp; Ready for Dispatch
            </span>

            <LinkButton href="/shop" variant="primary" size="lg">
              Build Your 3-Jar Box
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
