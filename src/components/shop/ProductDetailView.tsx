"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Flame,
  Heart,
  MapPin,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { useMarquee } from "@/components/shop/useMarquee";
import { useStorefront } from "@/components/store/StorefrontProvider";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { QuickViewModal } from "@/components/shop/QuickViewModal";
import { ShopProductCard } from "@/components/shop/ShopProductCard";
import { Container } from "@/components/ui/Container";
import type { ShopProduct } from "@/data/shopCatalog";
import { cn } from "@/lib/cn";
import { formatINR } from "@/utils/format";

interface ProductDetailViewProps {
  product: ShopProduct;
  relatedProducts: ShopProduct[];
}

const WISHLIST_STORAGE_KEY = "chatori-pahadan-wishlist-v1";

export function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<ShopProduct | null>(
    null
  );

  const { scrollerRef: carouselRef, nudge, pause, resume } = useMarquee(relatedProducts.length > 0);
  const { addItem, openCart } = useCart();
  const { settings } = useStorefront();

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setWishlistIds(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  function toggleWishlist(productId: string) {
    setWishlistIds((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      try {
        window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

  const activeVariant =
    product.variants[selectedVariantIdx] ?? product.variants[0];
  const activeImage =
    product.gallery_images[activeImageIdx] ?? product.image_url;
  const isWishlisted = wishlistIds.includes(product.id);

  const discountPercent =
    activeVariant.compareAtPrice &&
    activeVariant.compareAtPrice > activeVariant.price
      ? Math.round(
          ((activeVariant.compareAtPrice - activeVariant.price) /
            activeVariant.compareAtPrice) *
            100
        )
      : null;

  function handleAddToCart() {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image_url,
      weight: activeVariant.weight,
      price: activeVariant.price,
      compareAtPrice: activeVariant.compareAtPrice,
      quantity,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  function handleBuyNow() {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image_url,
      weight: activeVariant.weight,
      price: activeVariant.price,
      compareAtPrice: activeVariant.compareAtPrice,
      quantity,
    });
    openCart();
  }

  const hasInside = product.tasting_notes.length > 0 || product.ingredients.length > 0;
  const hasHighlights = product.highlights.length > 0;

  return (
    <>
      {/* Breadcrumb Bar */}
      <div className="border-b border-parchment bg-cream/55 py-3.5">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-ink-muted uppercase"
          >
            <Link href="/" className="hover:text-chilli">
              Home
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-chilli">
              Shop
            </Link>
            <span>/</span>
            <Link
              href={`/shop?category=${encodeURIComponent(product.category)}`}
              className="hover:text-chilli"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-ink">{product.name}</span>
          </nav>
        </Container>
      </div>

      {/* Main Product Section */}
      <section className="relative overflow-x-clip border-b border-parchment bg-ivory py-12 sm:py-16 lg:py-20">
        <Container className="relative z-10">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Large Image Gallery + Thumbnails */}
            <div className="flex items-start gap-3 lg:col-span-6">
              {product.gallery_images.length > 0 ? (
                <div className="flex max-h-[640px] w-14 shrink-0 flex-col gap-2 overflow-y-auto sm:w-16">
                  {product.gallery_images.map((img, idx) => {
                    const isActive = idx === activeImageIdx;
                    return (
                      <button
                        key={`${img}-${idx}`}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        aria-label={`View image ${idx + 1} of ${product.name}`}
                        className={cn(
                          "relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border bg-cream sm:h-16 sm:w-16",
                          isActive
                            ? "border-chilli ring-2 ring-chilli/30"
                            : "border-parchment opacity-80 hover:border-forest/40 hover:opacity-100"
                        )}
                      >
                        <Image
                          src={img}
                          alt=""
                          fill
                          sizes="64px"
                          className="object-contain"
                        />
                      </button>
                    );
                  })}
                </div>
              ) : null}
              <div className="min-w-0 flex-1 space-y-4">
              <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-parchment bg-cream shadow-lg">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage}
                    initial={{ opacity: 0.25, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeImage}
                      alt={product.name}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                {product.badge ? (
                  <span className="absolute top-4 left-4 rounded-full bg-mustard px-3.5 py-1 font-display text-xs font-semibold tracking-wider text-ink uppercase">
                    {product.badge}
                  </span>
                ) : null}

                {discountPercent ? (
                  <span className="absolute top-4 right-4 rounded-full bg-chilli px-3 py-1 font-display text-xs font-semibold tracking-wider text-ivory uppercase">
                    Save {discountPercent}%
                  </span>
                ) : null}
              </div>
              {product.video_url ? (
                <video
                  src={product.video_url}
                  controls
                  playsInline
                  className="w-full rounded-2xl bg-ink"
                />
              ) : null}
              </div>
            </div>

            {/* Right: Product Info & Purchase Controls */}
            <div className="space-y-7 lg:col-span-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.18em] text-forest uppercase">
                    <MapPin className="h-3.5 w-3.5 text-chilli" aria-hidden="true" />
                    {product.origin}
                  </span>

                  {product.heat_level > 0 ? (
                    <span className="inline-flex items-center gap-1 border border-chilli/30 bg-chilli/10 px-2.5 py-0.5 text-xs font-bold text-chilli uppercase">
                      {Array.from({ length: product.heat_level }).map((_, i) => (
                        <Flame
                          key={i}
                          className="h-3 w-3 fill-chilli"
                          aria-hidden="true"
                        />
                      ))}
                      <span className="ml-1">
                        {product.heat_level === 3
                          ? "Bold Heat"
                          : product.heat_level === 2
                            ? "Medium Spice"
                            : "Gentle Warmth"}
                      </span>
                    </span>
                  ) : null}
                </div>

                <h1 className="font-display text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl">
                  {product.name}
                </h1>

                {product.reviews.length > 0 ? (
                  <div className="flex items-center gap-2 text-xs font-semibold text-ink-muted">
                    <div className="flex items-center gap-0.5 text-mustard">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-mustard"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span>{product.reviews.length} Verified Reviews</span>
                  </div>
                ) : null}

                <div className="flex items-baseline gap-3 pt-1">
                  <span className="font-display text-4xl font-semibold text-ink">
                    {formatINR(activeVariant.price)}
                  </span>
                  {activeVariant.compareAtPrice ? (
                    <span className="font-display text-xl text-ink-muted line-through">
                      {formatINR(activeVariant.compareAtPrice)}
                    </span>
                  ) : null}
                  <span className="text-xs font-medium text-ink-muted">
                    (Inclusive of all taxes)
                  </span>
                </div>
                <p className="text-sm font-medium text-ink-muted">
                  {product.stock_quantity && product.stock_quantity > 0
                    ? `${product.stock_quantity} in stock`
                    : "Out of stock"}
                </p>

                <p className="max-w-xl text-sm font-normal leading-relaxed text-ink">
                  {product.description}
                </p>
              </div>

              {/* Weight & Quantity Selectors */}
              <div className="space-y-5 border-y border-parchment py-6">
                <div className="space-y-2.5">
                  <p className="text-xs font-bold tracking-wider text-ink uppercase">
                    Select Weight / Size
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {product.variants.map((variant, idx) => (
                      <button
                        key={variant.weight}
                        type="button"
                        onClick={() => setSelectedVariantIdx(idx)}
                        className={cn(
                          "rounded-xl border bg-transparent px-5 py-2.5 font-display text-sm font-semibold tracking-wide text-ink uppercase transition-colors",
                          idx === selectedVariantIdx ? "border-ink" : "border-ink/25"
                        )}
                      >
                        {variant.weight}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-5">
                  <div className="space-y-2">
                    <p className="text-xs font-bold tracking-wider text-ink uppercase">
                      Quantity
                    </p>
                    <div className="inline-flex items-center rounded-xl bg-cream">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="flex h-11 w-11 items-center justify-center rounded-l-xl text-ink transition-colors hover:bg-mustard-soft"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-10 text-center font-display text-base font-semibold text-ink">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="flex h-11 w-11 items-center justify-center rounded-r-xl text-ink transition-colors hover:bg-mustard-soft"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    className={cn(
                      "mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold tracking-wider uppercase transition-colors",
                      isWishlisted
                        ? "bg-chilli text-ivory"
                        : "bg-ivory text-ink ring-1 ring-ink/15 hover:bg-cream"
                    )}
                  >
                    <Heart
                      className={cn("h-4 w-4", isWishlisted && "fill-ivory")}
                      aria-hidden="true"
                    />
                    {isWishlisted ? "Wishlisted" : "Save"}
                  </button>
                </div>
              </div>

              {/* Add to Cart & Buy Now */}
              <div className="grid gap-3.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={cn(
                    "flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-display text-sm font-semibold transition-colors",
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
                      Add to Cart · {formatINR(activeVariant.price * quantity)}
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="flex items-center justify-center gap-2 rounded-full bg-mustard px-6 py-3.5 font-display text-sm font-semibold text-ink transition-colors hover:bg-chilli-dark hover:text-ivory"
                >
                  Buy Now
                </button>
              </div>

              {/* Delivery Information */}
              <div className="grid gap-3 rounded-2xl bg-cream/70 p-5 sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-chilli" aria-hidden="true" />
                  <div className="text-xs">
                    <p className="font-bold text-ink uppercase">Pan-India Delivery</p>
                    <p className="font-normal text-ink-muted">{settings?.delivery_note || (settings ? `Free above ₹${settings.free_shipping_threshold}` : "Pan-India delivery")}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Package className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <div className="text-xs">
                    <p className="font-bold text-ink uppercase">Glass Jar Safety</p>
                    <p className="font-normal text-ink-muted">Plastic-free cushioned box</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <div className="text-xs">
                    <p className="font-bold text-ink uppercase">Shelf Life</p>
                    <p className="font-normal text-ink-muted">{product.shelf_life || "Natural cure"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {hasInside || hasHighlights ? (
      <section className="border-b border-parchment bg-cream/45 py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {hasInside ? (
            <ScrollReveal className="space-y-5 rounded-2xl border border-parchment bg-ivory p-6 sm:p-8 lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-chilli uppercase">
                What Goes Inside
              </p>
              <h2 className="font-display text-3xl font-semibold text-ink">
                Ingredients &amp; Tasting Notes
              </h2>
              <div className="flex flex-wrap gap-2">
                {product.tasting_notes.map((note) => (
                  <span
                    key={note}
                    className="rounded-full bg-mustard-soft px-3 py-1 text-xs font-medium text-ink"
                  >
                    {note}
                  </span>
                ))}
              </div>
              <ul className="divide-y divide-parchment border-t border-parchment pt-2 text-sm text-ink-muted">
                {product.ingredients.map((ingredient) => (
                  <li key={ingredient} className="flex items-center gap-2.5 py-2.5">
                    <Sparkles className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                    <span className="font-normal text-ink">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            ) : null}

            {hasHighlights ? (
            <ScrollReveal
              delay={0.08}
              className="space-y-5 rounded-2xl border border-parchment bg-ivory p-6 sm:p-8 lg:col-span-6"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-chilli uppercase">
                Why Pahadi Kitchens
              </p>
              <h2 className="font-display text-3xl font-semibold text-ink">
                Product Highlights &amp; Benefits
              </h2>
              <ul className="space-y-4 pt-2">
                {product.highlights.map((highlight, idx) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3.5 border-b border-parchment pb-4 last:border-none last:pb-0"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mustard font-display text-xs font-semibold text-ink">
                      0{idx + 1}
                    </span>
                    <p className="text-sm font-normal leading-relaxed text-ink sm:text-base">
                      {highlight}
                    </p>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            ) : null}
          </div>
        </Container>
      </section>
      ) : null}

      {product.reviews.length > 0 ? (
      <section className="border-b border-parchment bg-ivory py-16 sm:py-20">
        <Container className="space-y-10">
          <ScrollReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-chilli uppercase">
                Customer Reviews
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-ink uppercase sm:text-5xl">
                Loved Across Indian Kitchens
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-3">
            {product.reviews.map((review, index) => (
              <ScrollReveal
                key={review.id}
                delay={index * 0.08}
                className="flex flex-col justify-between rounded-2xl border border-parchment bg-cream/45 p-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-mustard">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-mustard"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-ink-muted">
                      {review.date}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-ink">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="mt-5 border-t border-parchment pt-3 text-xs">
                  <p className="font-bold text-ink uppercase">{review.author}</p>
                  <p className="text-ink-muted">
                    {review.location} · Purchased {review.weightPurchased}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>
      ) : null}

      {/* Related Products Carousel */}
      <section className="relative overflow-hidden bg-ivory py-16 sm:py-24">
        <Container className="relative z-10 space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.22em] text-chilli uppercase">
                Pair It With
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-5xl">
                Related Mountain Jars
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => nudge(-1)}
                aria-label="Previous related products"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-ivory transition-colors hover:bg-forest-muted"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => nudge(1)}
                aria-label="Next related products"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-ivory transition-colors hover:bg-forest-muted"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            onMouseEnter={pause}
            onMouseLeave={resume}
            className="flex gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {[0, 1].flatMap((copy) => relatedProducts.map((related, idx) => (
              <div
                key={`${copy}-${related.id}`}
                data-marquee-card
                className="w-[19.5rem] max-w-full shrink-0"
              >
                <ShopProductCard
                  product={related}
                  colorIndex={idx}
                  isWishlisted={wishlistIds.includes(related.id)}
                  onToggleWishlist={toggleWishlist}
                  onQuickView={setQuickViewProduct}
                />
              </div>
            )))}
          </div>
        </Container>
      </section>

      <QuickViewModal
        key={quickViewProduct?.id ?? "closed"}
        product={quickViewProduct}
        isWishlisted={
          quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false
        }
        onToggleWishlist={toggleWishlist}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}
