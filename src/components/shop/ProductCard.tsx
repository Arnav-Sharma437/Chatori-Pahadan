"use client";

import { Check, Flame, Plus } from "lucide-react";
import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import type { Product } from "@/types/product";
import { cn } from "@/lib/cn";
import { formatINR } from "@/utils/format";

interface ProductCardProps {
  product: Product;
  colorIndex?: number;
}

const EARTHY_BACKDROPS = [
  "bg-[#EFE4D1]",
  "bg-[#E3EAD9]",
  "bg-[#F3E4CC]",
  "bg-[#EAE0D5]",
] as const;

export function ProductCard({ product, colorIndex = 0 }: ProductCardProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();

  const activeVariant = product.variants[selectedIndex] ?? product.variants[0];
  const backdropClass = EARTHY_BACKDROPS[colorIndex % EARTHY_BACKDROPS.length];

  function handleAdd() {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      weight: activeVariant.weight,
      price: activeVariant.price,
      compareAtPrice: activeVariant.compareAtPrice,
      quantity: 1,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-parchment bg-ivory p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-forest/35 hover:shadow-lg sm:p-3.5">
      {/* Earthy Organic Product Frame */}
      <div
        className={cn(
          "relative aspect-square w-full overflow-hidden rounded-xl",
          backdropClass
        )}
      >
        <Link
          href={`/shop/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="absolute inset-0 z-0"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 80vw, (max-width: 1200px) 40vw, 280px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        <div className="pointer-events-none absolute inset-x-2.5 top-2.5 z-10 flex items-start justify-between gap-2">
          {product.badge ? (
            <span className="rounded-full bg-ivory/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-forest uppercase shadow-xs backdrop-blur-xs">
              {product.badge}
            </span>
          ) : (
            <span />
          )}

          {product.heatLevel > 0 ? (
            <span
              title={`Spice level ${product.heatLevel} of 3`}
              className="inline-flex items-center gap-0.5 rounded-full bg-ivory/90 px-2 py-0.5 text-chilli shadow-xs backdrop-blur-xs"
            >
              {Array.from({ length: product.heatLevel }).map((_, i) => (
                <Flame key={i} className="h-3 w-3 fill-chilli" aria-hidden="true" />
              ))}
            </span>
          ) : null}
        </div>
      </div>

      {/* Warm Pahadi Editorial Details */}
      <div className="flex flex-1 flex-col justify-between pt-3">
        <div className="space-y-1">
          <p className="text-[10px] font-semibold tracking-[0.16em] text-forest uppercase">
            {product.origin}
          </p>

          <Link href={`/shop/${product.slug}`} className="block">
            <h3 className="line-clamp-2 min-h-[2.5rem] font-display text-base leading-snug font-semibold tracking-tight text-ink transition-colors hover:text-forest">
              {product.name}
            </h3>
          </Link>

          <p className="line-clamp-2 min-h-[2rem] text-xs leading-relaxed text-ink-muted">
            {product.tagline}
          </p>
        </div>

        <div className="mt-3 space-y-3 border-t border-parchment pt-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              {product.variants.map((variant, idx) => (
                <button
                  key={variant.weight}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={cn(
                    "rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors",
                    idx === selectedIndex
                      ? "border-forest bg-forest text-ivory"
                      : "border-parchment bg-cream/65 text-ink-muted hover:border-forest/40 hover:text-ink"
                  )}
                >
                  {variant.weight}
                </button>
              ))}
            </div>

            <div className="text-right">
              {activeVariant.compareAtPrice ? (
                <span className="mr-1.5 font-display text-xs text-ink-muted line-through">
                  {formatINR(activeVariant.compareAtPrice)}
                </span>
              ) : null}
              <span className="font-display text-lg font-semibold text-ink">
                {formatINR(activeVariant.price)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={cn(
              "flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 font-display text-xs font-medium tracking-wide transition-colors",
              justAdded
                ? "bg-forest text-ivory"
                : "bg-chilli text-ivory hover:bg-chilli-dark"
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
