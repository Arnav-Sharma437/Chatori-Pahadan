"use client";

import { motion } from "framer-motion";
import { Check, Eye, Flame, Heart, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { Badge } from "@/components/ui/Badge";
import type { ShopProduct } from "@/data/shopCatalog";
import { cn } from "@/lib/cn";
import { formatINR } from "@/utils/format";

interface ShopProductCardProps {
  product: ShopProduct;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: ShopProduct) => void;
}

export function ShopProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
}: ShopProductCardProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();

  const activeVariant = product.variants[selectedIdx] ?? product.variants[0];

  function handleAddToCart() {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image_url,
      weight: activeVariant.weight,
      price: activeVariant.price,
      quantity: 1,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-parchment bg-ivory transition-all duration-300 hover:-translate-y-1 hover:border-chilli/35 hover:shadow-lg"
    >
      <div className="relative aspect-[4/4.2] overflow-hidden bg-cream">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          className="relative block h-full w-full cursor-pointer text-left"
        >
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </button>

        <div className="pointer-events-none absolute inset-x-3.5 top-3.5 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {product.badge ? (
              <Badge tone="mustard" className="shadow-xs backdrop-blur-xs">
                {product.badge}
              </Badge>
            ) : null}
            {product.heat_level > 0 ? (
              <span
                title={`Spice level ${product.heat_level} of 3`}
                className="inline-flex items-center gap-0.5 rounded-full bg-ivory/90 px-2 py-1 text-chilli shadow-xs backdrop-blur-xs"
              >
                {Array.from({ length: product.heat_level }).map((_, i) => (
                  <Flame key={i} className="h-3 w-3 fill-chilli" aria-hidden="true" />
                ))}
              </span>
            ) : null}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={() => onToggleWishlist(product.id)}
            aria-label={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            className={cn(
              "pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border shadow-xs backdrop-blur-xs transition-colors",
              isWishlisted
                ? "border-chilli bg-chilli text-ivory"
                : "border-parchment bg-ivory/90 text-ink-muted hover:text-chilli"
            )}
          >
            <Heart
              className={cn("h-4 w-4", isWishlisted && "fill-ivory")}
              aria-hidden="true"
            />
          </motion.button>
        </div>

        {/* Quick View Hover Pill */}
        <div className="pointer-events-none absolute inset-x-4 bottom-3.5 flex justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-parchment bg-ivory/95 px-4 py-2 font-mono text-[11px] font-semibold tracking-wider text-ink uppercase shadow-md backdrop-blur-xs transition-colors hover:bg-forest hover:text-ivory"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            Quick View
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-[0.15em] text-forest uppercase">
              {product.category}
            </span>
            <span className="font-mono text-[11px] text-ink-muted">
              {product.origin.split(",")[0]}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-left"
          >
            <h3 className="font-display text-2xl leading-snug font-semibold text-ink transition-colors hover:text-chilli">
              {product.name}
            </h3>
          </button>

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
                  onClick={() => setSelectedIdx(idx)}
                  className={cn(
                    "rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors",
                    idx === selectedIdx
                      ? "border-forest bg-forest text-ivory"
                      : "border-parchment bg-cream/60 text-ink-muted hover:border-forest/40 hover:text-ink"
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

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold tracking-wider uppercase transition-colors",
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

            <button
              type="button"
              onClick={() => onQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-parchment bg-cream/60 text-ink-muted transition-colors hover:border-forest hover:text-forest sm:hidden"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
