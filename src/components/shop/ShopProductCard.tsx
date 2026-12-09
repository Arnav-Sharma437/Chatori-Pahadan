"use client";

import { motion } from "framer-motion";
import { Check, Eye, Flame, Heart, Plus } from "lucide-react";
import Image from "next/image";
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

const CARD_BACKDROPS = [
  "bg-mustard",
  "bg-forest",
  "bg-chilli-dark",
  "bg-[#C85A17]",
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
  const backdropClass = CARD_BACKDROPS[colorIndex % CARD_BACKDROPS.length];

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
      className="group relative flex flex-col border-2 border-ink bg-ivory p-4 shadow-[6px_6px_0px_#1c1815] transition-transform duration-300 hover:-translate-y-1.5 sm:p-5"
    >
      {/* Color-Blocked Image Frame */}
      <div
        className={cn(
          "relative aspect-[4/4.2] w-full overflow-hidden border-2 border-ink",
          backdropClass
        )}
      >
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
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </button>

        {/* Wishlist & Heat */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          {product.heat_level > 0 ? (
            <span
              title={`Spice level ${product.heat_level} of 3`}
              className="inline-flex items-center gap-0.5 border border-ink bg-ivory px-2.5 py-1 text-chilli"
            >
              {Array.from({ length: product.heat_level }).map((_, i) => (
                <Flame key={i} className="h-3.5 w-3.5 fill-chilli" aria-hidden="true" />
              ))}
            </span>
          ) : (
            <span />
          )}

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
              "pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink transition-colors",
              isWishlisted
                ? "bg-chilli text-ivory"
                : "bg-ivory text-ink hover:bg-mustard"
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
            className="pointer-events-auto inline-flex items-center gap-1.5 border-2 border-ink bg-ivory px-4 py-2 font-display text-xs font-bold tracking-wider text-ink uppercase shadow-md transition-colors hover:bg-mustard"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            Quick View
          </button>
        </div>
      </div>

      {/* Tilted Sticker */}
      {product.badge ? (
        <span className="pointer-events-none absolute top-3 left-3 z-10 -rotate-6 border-2 border-ink bg-mustard px-3 py-1 font-display text-xs font-bold tracking-wider text-ink uppercase shadow-xs">
          {product.badge}
        </span>
      ) : null}

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between pt-5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold tracking-[0.16em] text-forest uppercase">
              {product.category}
            </span>
            <span className="text-xs font-medium text-ink-muted">
              {product.origin.split(",")[0]}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-left"
          >
            <h3 className="font-display text-2xl leading-tight font-bold tracking-tight text-ink uppercase transition-colors hover:text-chilli sm:text-[1.65rem]">
              {product.name}
            </h3>
          </button>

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
                  onClick={() => setSelectedIdx(idx)}
                  className={cn(
                    "border px-3 py-1 text-xs font-bold tracking-wide uppercase transition-colors",
                    idx === selectedIdx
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

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 border-2 border-ink px-5 py-3.5 font-display text-sm font-bold tracking-wider uppercase transition-colors",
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

            <button
              type="button"
              onClick={() => onQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-ink bg-cream text-ink transition-colors hover:bg-mustard sm:hidden"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
