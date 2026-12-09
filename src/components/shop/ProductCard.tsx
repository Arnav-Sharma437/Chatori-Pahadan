"use client";

import { Check, Flame, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import type { Product } from "@/types/product";
import { cn } from "@/lib/cn";
import { formatINR } from "@/utils/format";

interface ProductCardProps {
  product: Product;
  colorIndex?: number;
}

const CARD_BACKDROPS = [
  "bg-mustard",
  "bg-forest",
  "bg-chilli-dark",
  "bg-[#C85A17]",
] as const;

export function ProductCard({ product, colorIndex = 0 }: ProductCardProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();

  const activeVariant = product.variants[selectedIndex] ?? product.variants[0];
  const backdropClass = CARD_BACKDROPS[colorIndex % CARD_BACKDROPS.length];

  function handleAdd() {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      weight: activeVariant.weight,
      price: activeVariant.price,
      quantity: 1,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <article className="group relative flex flex-col border-2 border-ink bg-ivory p-4 shadow-[6px_6px_0px_#1c1815] transition-transform duration-300 hover:-translate-y-1.5 sm:p-5">
      {/* Bold Color-Blocked Product Frame */}
      <div
        className={cn(
          "relative aspect-[4/4.2] w-full overflow-hidden border-2 border-ink",
          backdropClass
        )}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover mix-blend-normal transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {product.heatLevel > 0 ? (
          <span
            title={`Spice level ${product.heatLevel} of 3`}
            className="absolute top-3 right-3 inline-flex items-center gap-0.5 border border-ink bg-ivory px-2.5 py-1 text-chilli"
          >
            {Array.from({ length: product.heatLevel }).map((_, i) => (
              <Flame key={i} className="h-3.5 w-3.5 fill-chilli" aria-hidden="true" />
            ))}
          </span>
        ) : null}
      </div>

      {/* Playful Tilted Sticker */}
      {product.badge ? (
        <span className="pointer-events-none absolute top-3 left-3 z-10 -rotate-6 border-2 border-ink bg-mustard px-3 py-1 font-display text-xs font-bold tracking-wider text-ink uppercase shadow-xs">
          {product.badge}
        </span>
      ) : null}

      {/* Bold Editorial Typography & Controls */}
      <div className="flex flex-1 flex-col justify-between pt-5">
        <div className="space-y-1.5">
          <p className="text-xs font-bold tracking-[0.16em] text-forest uppercase">
            {product.origin}
          </p>

          <h3 className="font-display text-2xl leading-tight font-bold tracking-tight text-ink uppercase sm:text-[1.65rem]">
            {product.name}
          </h3>

          <p className="line-clamp-2 text-sm leading-relaxed text-ink-muted">
            {product.tagline}
          </p>
        </div>

        <div className="mt-5 space-y-4 border-t border-parchment pt-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {product.variants.map((variant, idx) => (
                <button
                  key={variant.weight}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={cn(
                    "border px-3 py-1 text-xs font-bold tracking-wide uppercase transition-colors",
                    idx === selectedIndex
                      ? "border-ink bg-ink text-ivory"
                      : "border-parchment bg-cream text-ink hover:border-ink"
                  )}
                >
                  {variant.weight}
                </button>
              ))}
            </div>

            <div className="text-right">
              {activeVariant.compareAtPrice ? (
                <span className="mr-2 font-display text-sm text-ink-muted line-through">
                  {formatINR(activeVariant.compareAtPrice)}
                </span>
              ) : null}
              <span className="font-display text-2xl font-bold text-ink">
                {formatINR(activeVariant.price)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={cn(
              "flex w-full items-center justify-center gap-2 border-2 border-ink px-5 py-3.5 font-display text-sm font-bold tracking-wider uppercase transition-colors",
              justAdded
                ? "bg-forest text-ivory"
                : "bg-chilli text-ivory hover:bg-mustard hover:text-ink"
            )}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Added to Bag
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
