"use client";

import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Check, PackagePlus, Sparkles } from "lucide-react";
import Image from "next/image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { useCart } from "@/components/cart/CartContext";
import { ScrollGarnish } from "@/components/motion/ScrollGarnish";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ProductCard } from "@/components/shop/ProductCard";
import { Container } from "@/components/ui/Container";
import { PRODUCTS_DATA } from "@/data/products";
import { cn } from "@/lib/cn";
import { formatINR } from "@/utils/format";

interface RectMetrics {
  top: number;
  left: number;
  width: number;
  height: number;
  deltaX: number;
  deltaY: number;
}

interface FlyingJarState {
  key: number;
  image: string;
  name: string;
  startTop: number;
  startLeft: number;
  deltaX: number;
  deltaY: number;
  targetSlot: 0 | 1 | 2;
  productId: string;
}

/**
 * Reserves section + Interactive Pahadi Farm Combo Box:
 * 1. The 3rd Reserves jar travels down into the open kraft box.
 * 2. The box stays open, shifts left, and reveals the 3-Jar Combo Builder on the right.
 * 3. Selecting any product keeps the active slot selected and floats the chosen
 *    jar smoothly from the clicked button directly into the box slot on the left.
 */
export function SpecialReservesToBox() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const thirdCardRef = useRef<HTMLDivElement>(null);
  const boxMouthRef = useRef<HTMLDivElement>(null);
  const comboSectionRef = useRef<HTMLElement>(null);
  const slotRefs = useRef<Array<HTMLButtonElement | null>>([null, null, null]);
  const flyCounterRef = useRef(0);

  const [metrics, setMetrics] = useState<RectMetrics>({
    top: 220,
    left: 600,
    width: 240,
    height: 240,
    deltaX: -260,
    deltaY: 540,
  });

  const [selectedIds, setSelectedIds] = useState<[string, string, string]>([
    PRODUCTS_DATA[1]?.id ?? PRODUCTS_DATA[0].id,
    PRODUCTS_DATA[6]?.id ?? PRODUCTS_DATA[0].id,
    PRODUCTS_DATA[2]?.id ?? PRODUCTS_DATA[0].id,
  ]);
  const [activeSlot, setActiveSlot] = useState<0 | 1 | 2>(1);
  const [flyingJar, setFlyingJar] = useState<FlyingJarState | null>(null);
  const [comboAdded, setComboAdded] = useState(false);
  const { addItem } = useCart();

  const specialItems = PRODUCTS_DATA.filter((p) => p.isSpecialCollection);
  const travelingProduct = specialItems[2] ?? specialItems[0];

  const slotProducts = useMemo(
    () =>
      selectedIds.map(
        (id) => PRODUCTS_DATA.find((p) => p.id === id) ?? PRODUCTS_DATA[0]
      ),
    [selectedIds]
  );

  const comboSubtotal = useMemo(
    () =>
      slotProducts.reduce(
        (sum, prod) => sum + (prod.variants[0]?.price ?? 349),
        0
      ),
    [slotProducts]
  );
  const comboDiscountedTotal = Math.round(comboSubtotal * 0.9);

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

  const jarX = useTransform(
    smooth,
    [0.05, 0.35, 0.62],
    [0, metrics.deltaX * 0.4, metrics.deltaX]
  );
  const jarY = useTransform(
    smooth,
    [0.05, 0.35, 0.62],
    [0, metrics.deltaY * 0.45, metrics.deltaY + 8]
  );
  const jarScale = useTransform(smooth, [0.05, 0.62], [1, 0.34]);
  const jarRotate = useTransform(smooth, [0.05, 0.35, 0.62], [0, -10, 0]);
  const jarOpacity = useTransform(
    smooth,
    [0.02, 0.08, 0.6, 0.68],
    [0, 1, 1, 0]
  );

  const boxEntranceX = useTransform(smooth, [0.55, 0.85], [110, 0]);
  const comboOpacity = useTransform(smooth, [0.6, 0.86], [0, 1]);
  const comboX = useTransform(smooth, [0.6, 0.86], [40, 0]);

  function handleSelectProductForSlot(
    productId: string,
    event: MouseEvent<HTMLButtonElement>
  ) {
    const product = PRODUCTS_DATA.find((p) => p.id === productId);
    const sectionEl = comboSectionRef.current;
    const targetSlotEl = slotRefs.current[activeSlot];

    if (product && sectionEl && targetSlotEl) {
      const sectionRect = sectionEl.getBoundingClientRect();
      const btnImgEl =
        event.currentTarget.querySelector("img") ?? event.currentTarget;
      const srcRect = btnImgEl.getBoundingClientRect();
      const dstRect = targetSlotEl.getBoundingClientRect();

      flyCounterRef.current += 1;
      setFlyingJar({
        key: flyCounterRef.current,
        image: product.image,
        name: product.name,
        startTop: srcRect.top - sectionRect.top,
        startLeft: srcRect.left - sectionRect.left,
        deltaX:
          dstRect.left +
          dstRect.width / 2 -
          (srcRect.left + srcRect.width / 2),
        deltaY:
          dstRect.top +
          dstRect.height / 2 -
          (srcRect.top + srcRect.height / 2),
        targetSlot: activeSlot,
        productId,
      });
    } else {
      // Fallback if refs aren't available
      setSelectedIds((prev) => {
        const next: [string, string, string] = [...prev] as [
          string,
          string,
          string,
        ];
        next[activeSlot] = productId;
        return next;
      });
    }
  }

  function handleAddComboToCart() {
    for (const prod of slotProducts) {
      const variant = prod.variants[0];
      addItem({
        productId: prod.id,
        slug: prod.slug,
        name: prod.name,
        image: prod.image,
        weight: variant?.weight ?? "250g",
        price: variant?.price ?? 349,
        quantity: 1,
      });
    }
    setComboAdded(true);
    window.setTimeout(() => setComboAdded(false), 1500);
  }

  return (
    <div ref={journeyRef} className="relative overflow-x-clip">
      {/* Traveling Jar emerging from the 3rd card */}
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
            clipPath: "inset(6% 18% 6% 18% round 36px)",
          }}
          className="pointer-events-none absolute z-20 overflow-hidden will-change-transform"
        >
          <Image
            src={travelingProduct.image}
            alt={travelingProduct.name}
            fill
            sizes="320px"
            className="scale-110 object-cover"
          />
        </motion.div>
      ) : null}

      {/* 1. Foraged & Small-Batch Reserves Section */}
      <section className="relative z-10 border-b border-parchment bg-cream py-20 sm:py-28">
        <ScrollGarnish
          variant="chilli"
          degrees={260}
          className="absolute top-10 right-6 z-10 hidden h-20 w-20 md:block lg:right-14"
        />

        <Container className="space-y-12">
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

      {/* 2. Richly Styled Open Pahadi Farm Box (Left) + Interactive Combo Builder (Right) */}
      <section
        ref={comboSectionRef}
        className="relative border-b border-parchment py-24 sm:py-28"
        style={{
          background:
            "radial-gradient(circle at 18% 35%, rgba(212, 150, 34, 0.22), transparent 48%), radial-gradient(circle at 85% 75%, rgba(158, 31, 27, 0.14), transparent 50%), linear-gradient(180deg, #F5ECDC 0%, #FAF6EE 100%)",
        }}
      >
        {/* Floating Jar flying from clicked product button directly into the box slot */}
        <AnimatePresence>
          {flyingJar ? (
            <motion.div
              key={flyingJar.key}
              initial={{
                x: 0,
                y: 0,
                scale: 1,
                rotate: 0,
                opacity: 1,
              }}
              animate={{
                x: flyingJar.deltaX,
                y: [0, -70, flyingJar.deltaY],
                scale: [1, 1.45, 1.15],
                rotate: [0, -12, 0],
                opacity: [1, 1, 0.95],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.58,
                ease: [0.22, 1, 0.36, 1],
              }}
              onAnimationComplete={() => {
                setSelectedIds((prev) => {
                  const next: [string, string, string] = [...prev] as [
                    string,
                    string,
                    string,
                  ];
                  next[flyingJar.targetSlot] = flyingJar.productId;
                  return next;
                });
                setFlyingJar(null);
              }}
              style={{
                top: flyingJar.startTop,
                left: flyingJar.startLeft,
              }}
              className="pointer-events-none absolute z-40 h-12 w-12 overflow-hidden rounded-xl border-2 border-mustard bg-ivory shadow-2xl will-change-transform"
            >
              <Image
                src={flyingJar.image}
                alt={flyingJar.name}
                fill
                sizes="72px"
                className="object-cover"
              />
            </motion.div>
          ) : null}
        </AnimatePresence>

        <Container>
          <div className="mb-14 text-center">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.22em] text-chilli uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Curate Your Own Box · Save 10%
            </p>
            <h2 className="mt-2 font-display text-4xl leading-tight font-semibold text-ink sm:text-5xl">
              Build Your 3-Jar Pahadi Combo
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-ink-muted">
              Select a slot, pick any mountain flavour on the right, and watch
              it float straight into your Pahadi Farm box.
            </p>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* LEFT: Open Pahadi Farm Kraft Box */}
            <motion.div
              style={{ x: boxEntranceX }}
              className="flex flex-col items-center lg:col-span-5"
            >
              <div className="relative w-full max-w-[400px]">
                {/* Open Top Lid Flap */}
                <div className="relative z-10 mx-auto flex h-24 w-[82%] items-center justify-center border-2 border-[#9B7042] bg-[#D6AC7C] shadow-inner">
                  <span className="font-display text-xl font-bold tracking-wider text-[#2B1E12] uppercase sm:text-2xl">
                    Pahadi Farm
                  </span>
                </div>

                {/* Box Body & Open Side Flaps */}
                <div className="relative mx-auto w-[82%]">
                  {/* Open Box Mouth showing 3 Live Selected Jars (z-10) */}
                  <div
                    ref={boxMouthRef}
                    className="relative z-10 flex h-24 items-end justify-around overflow-hidden border-x-2 border-[#8D6438] bg-[#5E4122] px-4"
                  >
                    {slotProducts.map((prod, slotIdx) => (
                      <button
                        key={slotIdx}
                        ref={(el) => {
                          slotRefs.current[slotIdx] = el;
                        }}
                        type="button"
                        onClick={() => setActiveSlot(slotIdx as 0 | 1 | 2)}
                        title={`Slot ${slotIdx + 1}: ${prod.name}`}
                        className={cn(
                          "relative transition-all",
                          slotIdx === 1 ? "h-16 w-16" : "h-20 w-16",
                          activeSlot === slotIdx &&
                            "ring-2 ring-mustard ring-offset-2 ring-offset-[#5E4122]"
                        )}
                      >
                        <motion.div
                          key={prod.id}
                          initial={{ scale: 0.9, opacity: 0.7 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.25 }}
                          className="relative h-full w-full overflow-hidden rounded-t-xl border border-parchment/50 bg-ivory"
                        >
                          <Image
                            src={prod.image}
                            alt={prod.name}
                            fill
                            sizes="72px"
                            className="object-cover"
                          />
                        </motion.div>
                      </button>
                    ))}
                  </div>

                  {/* Open Angled Side Flaps */}
                  <div
                    style={{ transformOrigin: "top right" }}
                    className="pointer-events-none absolute top-0 -left-12 z-30 h-24 w-12 rotate-[-38deg] border-2 border-[#9B7042] bg-[#C89B69] shadow-md sm:-left-14 sm:w-14"
                  />
                  <div
                    style={{ transformOrigin: "top left" }}
                    className="pointer-events-none absolute top-0 -right-12 z-30 h-24 w-12 rotate-[38deg] border-2 border-[#9B7042] bg-[#C89B69] shadow-md sm:-right-14 sm:w-14"
                  />

                  {/* Front Kraft Box Wall */}
                  <div className="relative z-30 flex h-44 flex-col items-center justify-center border-2 border-[#9B7042] bg-[#CFA372] px-6 text-center shadow-[0_26px_44px_-14px_rgba(28,24,21,0.38)] sm:h-48">
                    <p className="font-display text-2xl font-bold tracking-tight text-[#2B1E12] sm:text-3xl">
                      Ready to Ship with Pahadi Farm
                    </p>
                    <p className="mt-1.5 text-xs font-semibold tracking-[0.2em] text-[#4B351E] uppercase">
                      Good Food. Honest Taste.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: Interactive Combo Pack Builder */}
            <motion.div
              style={{ opacity: comboOpacity, x: comboX }}
              className="glass-ivory space-y-6 rounded-3xl border border-parchment p-6 shadow-lg sm:p-8 lg:col-span-7"
            >
              {/* 3 Active Box Slots (Stays on clicked slot — no auto-jump!) */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold tracking-[0.18em] text-forest uppercase">
                  1. Select a Box Slot (Jar 0{activeSlot + 1} Active)
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {slotProducts.map((prod, idx) => {
                    const isSelectedSlot = activeSlot === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveSlot(idx as 0 | 1 | 2)}
                        className={cn(
                          "flex flex-col items-start rounded-2xl border p-3 text-left transition-all",
                          isSelectedSlot
                            ? "border-chilli bg-chilli/10 ring-2 ring-chilli/30"
                            : "border-parchment bg-ivory/80 hover:border-forest/40"
                        )}
                      >
                        <span className="text-[10px] font-bold tracking-wider text-chilli uppercase">
                          Jar 0{idx + 1}
                        </span>
                        <span className="mt-1 line-clamp-1 font-display text-sm font-semibold text-ink">
                          {prod.name}
                        </span>
                        <span className="mt-0.5 text-xs font-medium text-ink-muted">
                          {formatINR(prod.variants[0]?.price ?? 349)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selectable Product Options */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold tracking-[0.18em] text-forest uppercase">
                  2. Pick Flavour for Jar 0{activeSlot + 1}
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {PRODUCTS_DATA.map((product) => {
                    const isCurrentInActiveSlot =
                      selectedIds[activeSlot] === product.id;
                    return (
                      <button
                        key={product.id}
                        type="button"
                        onClick={(e) => handleSelectProductForSlot(product.id, e)}
                        className={cn(
                          "flex items-center gap-3 rounded-2xl border p-2.5 text-left transition-all",
                          isCurrentInActiveSlot
                            ? "border-forest bg-forest text-ivory shadow-sm"
                            : "border-parchment bg-ivory hover:border-forest/40"
                        )}
                      >
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-parchment/40">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-sm font-semibold">
                            {product.name}
                          </p>
                          <p
                            className={cn(
                              "text-xs",
                              isCurrentInActiveSlot
                                ? "text-mustard-soft"
                                : "text-ink-muted"
                            )}
                          >
                            {product.variants[0]?.weight} ·{" "}
                            {formatINR(product.variants[0]?.price ?? 349)}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Combo Summary & Add Combo CTA */}
              <div className="flex flex-col justify-between gap-4 border-t border-parchment pt-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-forest uppercase">
                    3-Jar Combo Price (10% Off)
                  </p>
                  <div className="mt-0.5 flex items-baseline gap-2.5">
                    <span className="font-display text-3xl font-bold text-ink">
                      {formatINR(comboDiscountedTotal)}
                    </span>
                    <span className="font-display text-base text-ink-muted line-through">
                      {formatINR(comboSubtotal)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddComboToCart}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-display text-sm font-semibold tracking-wide transition-colors",
                    comboAdded
                      ? "bg-forest text-ivory"
                      : "bg-chilli text-ivory hover:bg-chilli-dark"
                  )}
                >
                  {comboAdded ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Combo Added to Bag
                    </>
                  ) : (
                    <>
                      <PackagePlus className="h-4 w-4" aria-hidden="true" />
                      Add 3-Jar Combo
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </div>
  );
}
