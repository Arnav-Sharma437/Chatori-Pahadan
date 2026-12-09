"use client";

import { motion } from "framer-motion";
import { Check, Eye, Flame, Heart, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import type { ShopProduct } from "@/data/shopCatalog";
import { cn } from "@/lib/cn";
import { formatINR } from "@/utils/format";

interface ShopProductCardProps {
  product: ShopProduct;
  colorIndex?: number;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: ShopProduct) => void;
}

const EARTHY_BACKDROPS = [
  "bg-[#EFE4D1]",
  "bg-[#E3EAD9]",
  "bg-[#F3E4CC]",
  "bg-[#EAE0D5]",
] as const;

export function ShopProductCard({
  product,
  colorIndex = 0,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
}: ShopProductCardProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();

  const activeVariant = product.variants[selectedIdx] ?? product.variants[0];
  const backdropClass = EARTHY_BACKDROPS[colorIndex % EARTHY_BACKDROPS.length];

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
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-parchment bg-ivory p-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-forest/35 hover:shadow-xl sm:p-5"
    >
      {/* Earthy Product Image Frame */}
      <div
        className={cn(
          "relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl",
          backdropClass
        )}
      >
        <Link
          href={`/shop/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="relative block h-full w-full"
        >
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Badges & Wishlist */}
        <div className="pointer-events-none absolute inset-x-3.5 top-3.5 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {product.badge ? (
              <span className="rounded-full bg-ivory/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-forest uppercase shadow-xs backdrop-blur-xs">
                {product.badge}
              </span>
            ) : null}

            {product.heat_level > 0 ? (
              <span
                title={`Spice level ${product.heat_level} of 3`}
                className="inline-flex items-center gap-0.5 rounded-full bg-ivory/90 px-2.5 py-1 text-chilli shadow-xs backdrop-blur-xs"
              >
                {Array.from({ length: product.heat_level }).map((_, i) => (
                  <Flame key={i} className="h-3.5 w-3.5 fill-chilli" aria-hidden="true" />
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
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-parchment bg-ivory/95 px-4 py-2 font-display text-xs font-semibold tracking-wide text-ink shadow-md backdrop-blur-xs transition-colors hover:bg-forest hover:text-ivory"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            Quick View
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between pt-5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold tracking-[0.15em] text-forest uppercase">
              {product.category}
            </span>
            <span className="text-xs text-ink-muted">
              {product.origin.split(",")[0]}
            </span>
          </div>

          <Link href={`/shop/${product.slug}`} className="block text-left">
            <h3 className="line-clamp-2 min-h-[3.75rem] font-display text-2xl leading-snug font-semibold tracking-tight text-ink transition-colors hover:text-chilli">
              {product.name}
            </h3>
          </Link>

          <p className="line-clamp-2 min-h-[2.75rem] text-sm leading-relaxed text-ink-muted">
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
                  onClick={() => setSelectedIdx(idx)}
                  className={cn(
                    "rounded-full border px-3.5 py-1 text-xs font-medium transition-colors",
                    idx === selectedIdx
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
                <span className="mr-2 font-display text-sm text-ink-muted line-through">
                  {formatINR(activeVariant.compareAtPrice)}
                </span>
              ) : null}
              <span className="font-display text-2xl font-semibold text-ink">
                {formatINR(activeVariant.price)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3.5 font-display text-sm font-medium tracking-wide transition-colors",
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
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-parchment bg-cream/65 text-ink transition-colors hover:border-forest hover:text-forest sm:hidden"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
