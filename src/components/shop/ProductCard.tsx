"use client";

import { Check, Flame, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { Badge } from "@/components/ui/Badge";
import type { Product } from "@/types/product";
import { cn } from "@/lib/cn";
import { formatINR } from "@/utils/format";

interface ProductCardProps {
  product: Product;
  tone?: "ivory" | "cream";
}

export function ProductCard({ product, tone = "ivory" }: ProductCardProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();

  const activeVariant = product.variants[selectedIndex] ?? product.variants[0];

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
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-3xl border border-parchment transition-all duration-300 hover:-translate-y-1 hover:border-chilli/35 hover:shadow-lg",
        tone === "ivory" ? "bg-ivory" : "bg-cream/65"
      )}
    >
      <div className="relative aspect-[4/4.3] overflow-hidden bg-cream">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div className="absolute inset-x-3.5 top-3.5 flex items-start justify-between gap-2">
          {product.badge ? (
            <Badge tone="mustard" className="shadow-xs backdrop-blur-xs">
              {product.badge}
            </Badge>
          ) : (
            <span />
          )}

          {product.heatLevel > 0 ? (
            <span
              title={`Spice level ${product.heatLevel} of 3`}
              className="inline-flex items-center gap-0.5 rounded-full bg-ivory/90 px-2.5 py-1 text-chilli shadow-xs backdrop-blur-xs"
            >
              {Array.from({ length: product.heatLevel }).map((_, i) => (
                <Flame key={i} className="h-3 w-3 fill-chilli" aria-hidden="true" />
              ))}
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-[0.16em] text-forest uppercase">
              {product.origin}
            </span>
          </div>

          <h3 className="font-display text-2xl leading-snug font-semibold text-ink">
            {product.name}
          </h3>

          <p className="line-clamp-2 text-sm leading-relaxed text-ink-muted">
            {product.tagline}
          </p>
        </div>

        <div className="mt-5 space-y-4 pt-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {product.variants.map((variant, idx) => (
                <button
                  key={variant.weight}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={cn(
                    "rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors",
                    idx === selectedIndex
                      ? "border-forest bg-forest text-ivory"
                      : "border-parchment bg-ivory text-ink-muted hover:border-forest/40 hover:text-ink"
                  )}
                >
                  {variant.weight}
                </button>
              ))}
            </div>

            <div className="text-right">
              <span className="font-mono text-base font-bold text-ink">
                {formatINR(activeVariant.price)}
              </span>
              {activeVariant.compareAtPrice ? (
                <span className="ml-1.5 font-mono text-xs text-ink-muted line-through">
                  {formatINR(activeVariant.compareAtPrice)}
                </span>
              ) : null}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={cn(
              "flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold tracking-wider uppercase transition-colors",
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
