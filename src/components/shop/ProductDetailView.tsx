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
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { useStorefront } from "@/components/store/StorefrontProvider";
import { ScrollGarnish } from "@/components/motion/ScrollGarnish";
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

  const carouselRef = useRef<HTMLDivElement>(null);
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

  function scrollCarousel(direction: "prev" | "next") {
    const el = carouselRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.8;
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }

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
        <ScrollGarnish
          variant="nimbu"
          degrees={280}
          className="absolute top-12 right-6 z-10 hidden h-20 w-20 xl:block"
        />

        <Container className="relative z-10">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Large Image Gallery + Thumbnails */}
            <div className="space-y-4 lg:col-span-6">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-3xl border border-parchment bg-cream shadow-lg">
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
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </motion.div>
                </AnimatePresence>

                {product.badge ? (
                  <span className="absolute top-4 left-4 -rotate-3 border-2 border-ink bg-mustard px-3.5 py-1 font-display text-xs font-bold tracking-wider text-ink uppercase shadow-xs">
                    {product.badge}
                  </span>
                ) : null}

                {discountPercent ? (
                  <span className="absolute top-4 right-4 border-2 border-ink bg-chilli px-3 py-1 font-display text-xs font-bold tracking-wider text-ivory uppercase">
                    Save {discountPercent}%
                  </span>
                ) : null}
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-3 gap-4">
                {product.gallery_images.map((img, idx) => {
                  const isActive = idx === activeImageIdx;
                  return (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`View image ${idx + 1} of ${product.name}`}
                      className={cn(
                        "relative aspect-[4/3] overflow-hidden rounded-2xl border transition-all",
                        isActive
                          ? "border-chilli ring-2 ring-chilli/30"
                          : "border-parchment opacity-75 hover:border-forest/40 hover:opacity-100"
                      )}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} view ${idx + 1}`}
                        fill
                        sizes="180px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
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

                <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-ink uppercase sm:text-5xl">
                  {product.name}
                </h1>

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
                  <span>4.9 · {product.reviews.length} Verified Reviews</span>
                </div>

                <div className="flex items-baseline gap-3 pt-1">
                  <span className="font-display text-4xl font-bold text-ink">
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

                <p className="text-base leading-relaxed text-ink-muted">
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
                          "border-2 px-5 py-2.5 font-display text-sm font-bold tracking-wide uppercase transition-colors",
                          idx === selectedVariantIdx
                            ? "border-ink bg-ink text-ivory"
                            : "border-parchment bg-cream/60 text-ink hover:border-ink"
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
                    <div className="inline-flex items-center border-2 border-ink bg-cream/40">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="flex h-11 w-11 items-center justify-center text-ink transition-colors hover:bg-mustard"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-10 text-center font-display text-base font-bold text-ink">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="flex h-11 w-11 items-center justify-center text-ink transition-colors hover:bg-mustard"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    className={cn(
                      "mt-6 inline-flex items-center gap-2 border-2 border-ink px-4 py-3 text-xs font-bold tracking-wider uppercase transition-colors",
                      isWishlisted
                        ? "bg-chilli text-ivory"
                        : "bg-ivory text-ink hover:bg-cream"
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
                    "flex items-center justify-center gap-2 border-2 border-ink px-6 py-4 font-display text-sm font-bold tracking-wider uppercase transition-colors",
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
                  className="flex items-center justify-center gap-2 border-2 border-ink bg-mustard px-6 py-4 font-display text-sm font-bold tracking-wider text-ink uppercase transition-colors hover:bg-forest hover:text-ivory"
                >
                  Buy Now
                </button>
              </div>

              {/* Delivery Information */}
              <div className="grid gap-3 border-2 border-parchment bg-cream/45 p-5 sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-chilli" aria-hidden="true" />
                  <div className="text-xs">
                    <p className="font-bold text-ink uppercase">Pan-India Delivery</p>
                    <p className="text-ink-muted">{settings?.delivery_note || "Free above ₹999 · 3–5 days"}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Package className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <div className="text-xs">
                    <p className="font-bold text-ink uppercase">Glass Jar Safety</p>
                    <p className="text-ink-muted">Plastic-free cushioned box</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <div className="text-xs">
                    <p className="font-bold text-ink uppercase">Shelf Life</p>
                    <p className="text-ink-muted">{product.shelf_life} natural cure</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Ingredients, Tasting Notes & Highlights */}
      <section className="border-b border-parchment bg-cream/45 py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <ScrollReveal className="space-y-5 border-2 border-ink bg-ivory p-6 sm:p-8 lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.2em] text-chilli uppercase">
                What Goes Inside
              </p>
              <h2 className="font-display text-3xl font-bold text-ink uppercase">
                Ingredients &amp; Tasting Notes
              </h2>
              <div className="flex flex-wrap gap-2">
                {product.tasting_notes.map((note) => (
                  <span
                    key={note}
                    className="border border-ink bg-mustard-soft px-3 py-1 text-xs font-bold text-ink uppercase"
                  >
                    {note}
                  </span>
                ))}
              </div>
              <ul className="divide-y divide-parchment border-t border-parchment pt-2 text-sm text-ink-muted">
                {product.ingredients.map((ingredient) => (
                  <li key={ingredient} className="flex items-center gap-2.5 py-2.5">
                    <Sparkles className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                    <span className="font-medium text-ink">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal
              delay={0.08}
              className="space-y-5 border-2 border-ink bg-forest p-6 text-ivory sm:p-8 lg:col-span-6"
            >
              <p className="text-xs font-bold tracking-[0.2em] text-mustard-soft uppercase">
                Why Pahadi Kitchens
              </p>
              <h2 className="font-display text-3xl font-bold uppercase">
                Product Highlights &amp; Benefits
              </h2>
              <ul className="space-y-4 pt-2">
                {product.highlights.map((highlight, idx) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3.5 border-b border-ivory/15 pb-4 last:border-none last:pb-0"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-mustard font-display text-xs font-bold text-ink">
                      0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-ivory/90 sm:text-base">
                      {highlight}
                    </p>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* Customer Reviews */}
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
            <p className="font-display text-lg font-bold text-forest">
              4.9 / 5 Average Rating
            </p>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-3">
            {product.reviews.map((review, index) => (
              <ScrollReveal
                key={review.id}
                delay={index * 0.08}
                className="flex flex-col justify-between border-2 border-ink bg-cream/45 p-6 shadow-[4px_4px_0px_#1c1815]"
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

      {/* Related Products Carousel */}
      <section className="relative overflow-hidden bg-forest py-16 text-ivory sm:py-24">
        <Container className="relative z-10 space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.22em] text-mustard-soft uppercase">
                Pair It With
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold uppercase sm:text-5xl">
                Related Mountain Jars
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollCarousel("prev")}
                aria-label="Previous related products"
                className="flex h-11 w-11 items-center justify-center border-2 border-ink bg-ivory text-ink transition-colors hover:bg-mustard"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel("next")}
                aria-label="Next related products"
                className="flex h-11 w-11 items-center justify-center border-2 border-ink bg-ivory text-ink transition-colors hover:bg-mustard"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex snap-x snap-mandatory gap-8 overflow-x-auto pb-4"
          >
            {relatedProducts.map((related, idx) => (
              <div
                key={related.id}
                className="w-[19.5rem] max-w-full shrink-0 snap-start"
              >
                <ShopProductCard
                  product={related}
                  colorIndex={idx}
                  isWishlisted={wishlistIds.includes(related.id)}
                  onToggleWishlist={toggleWishlist}
                  onQuickView={setQuickViewProduct}
                />
              </div>
            ))}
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
