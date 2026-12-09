"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpDown, Heart, SlidersHorizontal, Sparkles } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { QuickViewModal } from "@/components/shop/QuickViewModal";
import { ShopProductCard } from "@/components/shop/ShopProductCard";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import {
  SHOP_CATEGORIES,
  SHOP_PRODUCTS,
  type ShopCategory,
  type ShopProduct,
  type ShopSortOption,
} from "@/data/shopCatalog";
import { cn } from "@/lib/cn";

const WISHLIST_STORAGE_KEY = "chatori-pahadan-wishlist-v1";

export function ShopCatalogView() {
  const [activeCategory, setActiveCategory] = useState<ShopCategory>("All");
  const [sortBy, setSortBy] = useState<ShopSortOption>("featured");
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ShopProduct | null>(
    null
  );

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

  const categoryCounts = useMemo(() => {
    const counts: Record<ShopCategory, number> = {
      All: SHOP_PRODUCTS.length,
      Pickles: 0,
      "Desi Ghee": 0,
      Mushrooms: 0,
      "Pahadi Specials": 0,
    };
    for (const product of SHOP_PRODUCTS) {
      counts[product.category] += 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    let list = SHOP_PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      const matchesWishlist =
        !wishlistOnly || wishlistIds.includes(product.id);
      return matchesCategory && matchesWishlist;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort((a, b) => a.featured_rank - b.featured_rank);
    }

    return list;
  }, [activeCategory, sortBy, wishlistOnly, wishlistIds]);

  return (
    <>
      {/* Editorial Shop Banner */}
      <section className="relative overflow-hidden border-b border-parchment bg-cream/65 py-12 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-mustard-soft/50 blur-3xl"
        />

        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone="mustard">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Shop All Products
                </Badge>
                <span className="font-mono text-xs tracking-[0.18em] text-forest uppercase">
                  {SHOP_PRODUCTS.length} Small-Batch Provisions
                </span>
              </div>

              <h1 className="font-display text-4xl leading-[1.04] font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                The Himalayan{" "}
                <span className="italic text-chilli">Pantry</span> Collection
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                Sun-cured Pahadi pickles, Bilona A2 mountain ghee, rare foraged
                morel mushrooms, and heirloom chutneys — jarred fresh in
                Himachal Pradesh.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-parchment bg-ivory p-2 shadow-md">
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/images/hero-himalayan-pantry.jpg"
                    alt="Chatori Pahadan jars, spices, and mountain pantry spread"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                  <p className="absolute bottom-3.5 left-4 font-mono text-[11px] tracking-[0.18em] text-mustard-soft uppercase">
                    Free Pan-India Shipping Above ₹999
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Filter Bar & Product Grid */}
      <section className="bg-ivory py-12 sm:py-16">
        <Container className="space-y-10">
          <div className="flex flex-col justify-between gap-5 rounded-3xl border border-parchment bg-cream/45 p-4 sm:p-5 lg:flex-row lg:items-center">
            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 hidden items-center gap-1.5 font-mono text-xs tracking-wider text-ink-muted uppercase sm:inline-flex">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                Filter:
              </span>

              {SHOP_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-colors",
                      isActive
                        ? "border-chilli bg-chilli text-ivory shadow-xs"
                        : "border-parchment bg-ivory text-ink-muted hover:border-forest/40 hover:text-ink"
                    )}
                  >
                    <span>{category}</span>
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 font-mono text-[10px]",
                        isActive
                          ? "bg-ivory/20 text-ivory"
                          : "bg-cream text-ink-muted"
                      )}
                    >
                      {categoryCounts[category]}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setWishlistOnly((prev) => !prev)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors",
                  wishlistOnly
                    ? "border-forest bg-forest text-ivory"
                    : "border-parchment bg-ivory text-ink-muted hover:border-chilli/40 hover:text-chilli"
                )}
              >
                <Heart
                  className={cn(
                    "h-3.5 w-3.5",
                    wishlistOnly && "fill-ivory"
                  )}
                  aria-hidden="true"
                />
                <span>Wishlist</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 font-mono text-[10px]",
                    wishlistOnly
                      ? "bg-ivory/20 text-ivory"
                      : "bg-cream text-ink-muted"
                  )}
                >
                  {wishlistIds.length}
                </span>
              </button>
            </div>

            {/* Sort Control */}
            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <span className="font-mono text-xs text-ink-muted">
                Showing {filteredProducts.length} items
              </span>

              <label className="relative inline-flex items-center">
                <ArrowUpDown
                  className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-forest"
                  aria-hidden="true"
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as ShopSortOption)}
                  aria-label="Sort products"
                  className="cursor-pointer appearance-none rounded-full border border-parchment bg-ivory py-2 pr-8 pl-9 font-mono text-xs font-medium text-ink transition-colors hover:border-forest/40 focus:border-chilli focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>

          {/* Responsive Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-parchment bg-cream/35 px-6 py-16 text-center">
              <p className="font-display text-3xl font-semibold text-ink">
                No jars match this filter yet
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                Clear the wishlist filter or switch categories to explore all
                Himachali provisions.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setWishlistOnly(false);
                }}
                className="mt-5 rounded-full bg-chilli px-6 py-2.5 text-xs font-semibold tracking-wider text-ivory uppercase hover:bg-chilli-dark"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <ShopProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlistIds.includes(product.id)}
                    onToggleWishlist={toggleWishlist}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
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
