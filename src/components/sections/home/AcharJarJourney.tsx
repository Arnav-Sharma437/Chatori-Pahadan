"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Check, Flame, MapPin, Plus } from "lucide-react";
import Image from "@/components/ui/AppImage";
import { useRef, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SIGNATURE_JAR } from "@/data/products";
import { cn } from "@/lib/cn";
import { formatINR } from "@/utils/format";

const CRAFT_STEPS = [
  {
    step: "01",
    title: "Kangra Winter Sun",
    detail: "Slow-cured for 21 days in glass martabans for deep caramelised heat.",
  },
  {
    step: "02",
    title: "Heirloom Pahadi Garlic",
    detail: "Pungent single-clove mountain garlic folded in whole for rich bite.",
  },
  {
    step: "03",
    title: "Kachi Ghani Mustard Oil",
    detail: "Cold-pressed in wooden kolhus — golden, aromatic, and preservative-free.",
  },
] as const;

/**
 * Scroll-choreographed product showcase:
 * As the user scrolls into the section, the Kangra Lal Mirch Achaar jar
 * enters from above, glides downward with a subtle tilt, and settles
 * onto its product pedestal alongside interactive cart controls.
 */
export function AcharJarJourney() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.7,
  });

  const jarY = useTransform(smoothProgress, [0, 0.65, 1], [-140, -24, 0]);
  const jarRotate = useTransform(smoothProgress, [0, 0.7, 1], [-12, 3, 0]);
  const jarScale = useTransform(smoothProgress, [0, 0.8, 1], [0.82, 0.96, 1]);
  const jarOpacity = useTransform(smoothProgress, [0, 0.25, 1], [0.25, 0.9, 1]);
  const shadowScale = useTransform(smoothProgress, [0, 1], [0.55, 1]);
  const shadowOpacity = useTransform(smoothProgress, [0, 0.7, 1], [0.1, 0.35, 0.75]);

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
    window.setTimeout(() => setAdded(false), 1300);
  }

  return (
    <section
      id="signature-jar-journey"
      ref={stageRef}
      className="relative overflow-hidden border-b border-parchment bg-cream/65 py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-chilli uppercase">
              Signature Jar Spotlight
            </p>
            <h2 className="font-display text-4xl leading-tight font-semibold text-ink sm:text-5xl">
              From Mountain Terrace to Your Table
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
            Watch our flagship Kangra Lal Mirch jar settle into the pantry — crafted in small 40-jar batches every season.
          </p>
        </div>

        <div className="grid items-center gap-10 rounded-[2.25rem] border border-parchment bg-ivory p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
          {/* Scroll-settling Jar Pedestal */}
          <div className="relative flex min-h-[360px] flex-col items-center justify-center rounded-3xl bg-cream/80 px-6 py-10 sm:min-h-[440px] lg:col-span-5">
            <div className="absolute top-4 left-4">
              <Badge tone="chilli">
                <Flame className="h-3 w-3 fill-chilli" aria-hidden="true" />
                Bold Pahadi Heat
              </Badge>
            </div>

            <motion.div
              style={{
                y: jarY,
                rotate: jarRotate,
                scale: jarScale,
                opacity: jarOpacity,
              }}
              className="relative z-10 h-64 w-64 will-change-transform sm:h-80 sm:w-80"
            >
              <Image
                src={SIGNATURE_JAR.image}
                alt={SIGNATURE_JAR.name}
                fill
                sizes="(max-width: 640px) 256px, 320px"
                className="rounded-2xl object-contain drop-shadow-xl"
              />
            </motion.div>

            {/* Pedestal shadow that tightens as the jar lands */}
            <motion.div
              style={{ scaleX: shadowScale, opacity: shadowOpacity }}
              aria-hidden="true"
              className="mt-2 h-4 w-48 rounded-full bg-ink/20 blur-md"
            />
            <p className="mt-4 font-mono text-[11px] tracking-[0.2em] text-forest uppercase">
              Settled · {SIGNATURE_JAR.origin}
            </p>
          </div>

          {/* Product Details & Craft Notes */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone="mustard">{SIGNATURE_JAR.badge}</Badge>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-forest">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {SIGNATURE_JAR.origin}
                </span>
              </div>

              <h3 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                {SIGNATURE_JAR.name}
              </h3>

              <p className="text-base leading-relaxed text-ink-muted">
                {SIGNATURE_JAR.description}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {CRAFT_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-parchment bg-cream/45 p-4"
                >
                  <p className="font-mono text-[11px] font-semibold text-chilli">
                    {item.step}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-ink">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between gap-5 border-t border-parchment pt-6 sm:flex-row sm:items-center">
              <div className="space-y-2">
                <p className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                  Select Jar Size
                </p>
                <div className="flex items-center gap-2">
                  {SIGNATURE_JAR.variants.map((variant, idx) => (
                    <button
                      key={variant.weight}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={cn(
                        "rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition-colors",
                        idx === selectedVariantIdx
                          ? "border-forest bg-forest text-ivory"
                          : "border-parchment bg-cream/60 text-ink-muted hover:border-forest/40 hover:text-ink"
                      )}
                    >
                      {variant.weight} · {formatINR(variant.price)}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddSignatureJar}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold tracking-wider uppercase transition-colors",
                  added
                    ? "bg-forest text-ivory"
                    : "bg-chilli text-ivory hover:bg-chilli-dark"
                )}
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Added {activeVariant.weight} Jar
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Add to Bag · {formatINR(activeVariant.price)}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
