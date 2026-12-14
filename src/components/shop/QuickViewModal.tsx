"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Clock, Flame, Heart, MapPin, Plus, X } from "lucide-react";
import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { Badge } from "@/components/ui/Badge";
import type { ShopProduct } from "@/data/shopCatalog";
import { cn } from "@/lib/cn";
import { formatINR } from "@/utils/format";

interface QuickViewModalProps {
  product: ShopProduct | null;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onClose: () => void;
}

export function QuickViewModal({
  product,
  isWishlisted,
  onToggleWishlist,
  onClose,
}: QuickViewModalProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    if (!product) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  const activeVariant = product
    ? product.variants[selectedIdx] ?? product.variants[0]
    : null;

  function handleAddToCart() {
    if (!product || !activeVariant) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image_url,
      weight: activeVariant.weight,
      price: activeVariant.price,
      compareAtPrice: activeVariant.compareAtPrice,
      quantity: 1,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <AnimatePresence>
      {product && activeVariant ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-parchment bg-ivory shadow-2xl md:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-parchment bg-ivory/90 text-ink transition-colors hover:bg-cream"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative min-h-[280px] bg-cream md:col-span-5 md:min-h-[460px]">
              <Image
                src={product.image_url}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
              />
              {product.badge ? (
                <div className="absolute top-4 left-4">
                  <Badge tone="mustard">{product.badge}</Badge>
                </div>
              ) : null}
            </div>

            <div className="flex flex-col justify-between space-y-6 p-6 sm:p-8 md:col-span-7">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5 pr-10">
                  <Badge tone="forest">{product.category}</Badge>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted">
                    <MapPin className="h-3.5 w-3.5 text-chilli" aria-hidden="true" />
                    {product.origin}
                  </span>
                  {product.heat_level > 0 ? (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-chilli/10 px-2.5 py-0.5 text-chilli">
                      {Array.from({ length: product.heat_level }).map((_, i) => (
                        <Flame
                          key={i}
                          className="h-3 w-3 fill-chilli"
                          aria-hidden="true"
                        />
                      ))}
                    </span>
                  ) : null}
                </div>

                <div>
                  <h2 className="font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {product.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.tasting_notes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full border border-parchment bg-cream/65 px-3 py-1 font-mono text-[11px] text-ink"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                <div className="space-y-1.5 rounded-2xl border border-parchment bg-cream/45 p-4 text-xs text-ink-muted">
                  <p>
                    <strong className="font-semibold text-ink">Ingredients:</strong>{" "}
                    {product.ingredients.join(", ")}
                  </p>
                  <p className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-ink">Shelf Life:</strong>{" "}
                      {product.shelf_life}
                    </span>
                  </p>
                </div>
              </div>

              <div className="space-y-4 border-t border-parchment pt-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    {product.variants.map((variant, idx) => (
                      <button
                        key={variant.weight}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        className={cn(
                          "rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition-colors",
                          idx === selectedIdx
                            ? "border-forest bg-forest text-ivory"
                            : "border-parchment bg-cream/60 text-ink-muted hover:border-forest/40 hover:text-ink"
                        )}
                      >
                        {variant.weight}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-2xl font-bold text-ink">
                      {formatINR(activeVariant.price)}
                    </span>
                    {activeVariant.compareAtPrice ? (
                      <span className="font-mono text-sm text-ink-muted line-through">
                        {formatINR(activeVariant.compareAtPrice)}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className={cn(
                      "flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold tracking-wider uppercase transition-colors",
                      added
                        ? "bg-forest text-ivory"
                        : "bg-chilli text-ivory hover:bg-chilli-dark"
                    )}
                  >
                    {added ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Added to Bag
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        Add {activeVariant.weight} to Cart
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={
                      isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                    }
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors",
                      isWishlisted
                        ? "border-chilli bg-chilli/10 text-chilli"
                        : "border-parchment bg-cream/60 text-ink-muted hover:border-chilli/40 hover:text-chilli"
                    )}
                  >
                    <Heart
                      className={cn("h-5 w-5", isWishlisted && "fill-chilli")}
                      aria-hidden="true"
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <Link
                    href={`/shop/${product.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-wider text-chilli uppercase underline-offset-4 hover:underline"
                  >
                    View Full Product Details
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
