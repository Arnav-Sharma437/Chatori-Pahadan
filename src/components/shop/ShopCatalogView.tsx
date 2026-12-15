"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpDown, Heart, SlidersHorizontal } from "lucide-react";
import Image from "@/components/ui/AppImage";
import { useSearchParams } from "@/lib/navigation";
import { useEffect, useMemo, useState } from "react";
import { ScrollGarnish } from "@/components/motion/ScrollGarnish";
import { QuickViewModal } from "@/components/shop/QuickViewModal";
import { ShopProductCard } from "@/components/shop/ShopProductCard";
import { Container } from "@/components/ui/Container";
import { PopMarquee } from "@/components/ui/PopArt";
import {
  type ShopProduct,
  type ShopSortOption,
} from "@/data/shopCatalog";
import { cn } from "@/lib/cn";
import { fetchStoreProducts } from "@/lib/storeApi";

const WISHLIST_STORAGE_KEY = "chatori-pahadan-wishlist-v1";

export function ShopCatalogView() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const queryParam = (searchParams.get("q") ?? "").trim().toLowerCase();

  const [catalog, setCatalog] = useState<ShopProduct[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [catalogState, setCatalogState] = useState<"loading" | "ready" | "unavailable">("loading");
  const [activeCategory, setActiveCategory] = useState(categoryParam ?? "All");
  const [sortBy, setSortBy] = useState<ShopSortOption>("featured");
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ShopProduct | null>(
    null
  );

  useEffect(() => {
    let cancelled = false;
    fetchStoreProducts().then((result) => {
      if (cancelled) return;
      if (!result.ok) {
        setCatalog([]);
        setCatalogState("unavailable");
        return;
      }
      setCatalog(result.items);
      const names = ["All", ...Array.from(new Set(result.items.map((product) => product.category)))];
      setCategories(names);
      setCatalogState("ready");
      if (categoryParam) {
        const match = result.items.find(
          (product) => product.category === categoryParam || product.category_slug === categoryParam,
        );
        setActiveCategory(match?.category ?? categoryParam);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [categoryParam]);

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
    const counts: Record<string, number> = { All: catalog.length };
    for (const product of catalog) {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
    }
    return counts;
  }, [catalog]);

  const filteredProducts = useMemo(() => {
    let list = catalog.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory ||
        product.category_slug === activeCategory;
      const matchesWishlist =
        !wishlistOnly || wishlistIds.includes(product.id);
      const matchesQuery =
        !queryParam ||
        product.name.toLowerCase().includes(queryParam) ||
        product.tagline.toLowerCase().includes(queryParam) ||
        product.category.toLowerCase().includes(queryParam) ||
        product.origin.toLowerCase().includes(queryParam);
      return matchesCategory && matchesWishlist && matchesQuery;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort((a, b) => a.featured_rank - b.featured_rank);
    }

    return list;
  }, [catalog, activeCategory, sortBy, wishlistOnly, wishlistIds, queryParam]);

  return (
    <>
      {/* Full-Width Clean Shop Banner */}
      <section className="relative flex min-h-[40vh] w-full items-center overflow-hidden border-b border-parchment sm:min-h-[46vh]">
        <Image
          src="/images/hero-himalayan-pantry.jpg"
          alt="Chatori Pahadan Himalayan pantry collection"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/50 to-ink/25"
        />

        <Container className="relative z-10 py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl space-y-4 text-ivory"
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-mustard-soft uppercase">
              Shop All Products
            </p>
            <h1 className="font-display text-4xl leading-[1.06] font-semibold tracking-tight sm:text-6xl">
              The Himalayan Pantry
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-ivory/85 sm:text-lg">
              Sun-cured Pahadi pickles, Bilona A2 desi ghee, wild Guchhi
              mushrooms, and orchard specials.
            </p>
          </motion.div>
        </Container>
      </section>

      <PopMarquee />

      {/* Filter Bar & Product Grid */}
      <section className="relative overflow-hidden bg-ivory py-12 sm:py-16">
        <ScrollGarnish
          variant="nimbu"
          degrees={320}
          className="absolute top-6 right-6 z-20 hidden h-20 w-20 sm:block lg:right-14"
        />
        <Container className="relative z-10 space-y-10">
          <div className="glass-ivory flex flex-col justify-between gap-5 rounded-3xl border-2 border-ink/15 p-4 sm:p-5 lg:flex-row lg:items-center">
            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 hidden items-center gap-1.5 font-mono text-xs tracking-wider text-ink-muted uppercase sm:inline-flex">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                Filter:
              </span>

              {categories.map((category) => {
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
                {catalogState === "loading"
                  ? "Loading the shop"
                  : catalogState === "unavailable"
                    ? "The shop catalog is unavailable"
                    : catalog.length === 0
                      ? "No products have been published yet"
                      : "No jars match this filter yet"}
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                {catalog.length === 0
                  ? "Products saved in the admin appear here when they are active."
                  : "Clear the wishlist filter or switch categories to explore the published jars."}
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
              className="flex flex-wrap justify-center gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, index) => (
                  <div key={product.id} className="w-[19.5rem] max-w-full shrink-0">
                    <ShopProductCard
                      product={product}
                      colorIndex={index}
                      isWishlisted={wishlistIds.includes(product.id)}
                      onToggleWishlist={toggleWishlist}
                      onQuickView={setQuickViewProduct}
                    />
                  </div>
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
