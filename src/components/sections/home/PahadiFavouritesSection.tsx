"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ProductCard } from "@/components/shop/ProductCard";
import { Container } from "@/components/ui/Container";
import type { ShopProduct } from "@/data/shopCatalog";
import { fetchStoreProducts } from "@/lib/storeApi";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";

const TABS = [
  { id: "new-arrivals", label: "New Arrivals" },
  { id: "best-sellers", label: "Best Sellers" },
  { id: "featured", label: "Featured" },
] as const;

type FavouriteTabId = (typeof TABS)[number]["id"];

function toCard(product: ShopProduct): Product {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    tagline: product.tagline,
    category: product.category,
    categorySlug: product.category_slug,
    origin: product.origin,
    heatLevel: product.heat_level,
    image: product.image_url,
    badge: product.badge,
    description: product.description,
    tastingNotes: product.tasting_notes,
    variants: product.variants,
    isBestseller: product.is_bestseller,
  };
}

/**
 * Tabbed favourites grid placed under the mountain story, reusing ProductCard.
 */
export function PahadiFavouritesSection() {
  const [activeTab, setActiveTab] = useState<FavouriteTabId>("new-arrivals");
  const [groups, setGroups] = useState<Record<FavouriteTabId, Product[]>>({
    "new-arrivals": [],
    "best-sellers": [],
    featured: [],
  });
  const currentTab = TABS.find((tab) => tab.id === activeTab) ?? TABS[0];
  const products = groups[currentTab.id];

  useEffect(() => {
    Promise.all([
      fetchStoreProducts("sort=newest"),
      fetchStoreProducts("bestseller=1"),
      fetchStoreProducts("featured=1"),
    ]).then(([newest, bestsellers, featured]) => {
      setGroups({
        "new-arrivals": newest.ok ? newest.items.slice(0, 4).map(toCard) : [],
        "best-sellers": bestsellers.ok ? bestsellers.items.slice(0, 4).map(toCard) : [],
        featured: featured.ok ? featured.items.slice(0, 4).map(toCard) : [],
      });
    });
  }, []);

  return (
    <section className="bg-ivory pt-16 pb-8 sm:pt-24 sm:pb-10">
      <Container className="space-y-10 sm:space-y-12">
        <ScrollReveal className="space-y-2 text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Our Pahadi Favourites
          </h2>
          <p className="text-sm text-ink-muted sm:text-base">
            Authentic Flavours From The Hills
          </p>
        </ScrollReveal>

        <div
          role="tablist"
          aria-label="Favourite product groups"
          className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3"
        >
          {TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`favourites-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`favourites-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative pb-2 text-sm transition-colors duration-200",
                  isActive
                    ? "font-semibold text-forest"
                    : "font-medium text-ink-muted hover:text-ink"
                )}
              >
                {tab.label}
                {isActive ? (
                  <motion.span
                    layoutId="pahadi-favourites-tab"
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-forest"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab.id}
            role="tabpanel"
            id={`favourites-panel-${currentTab.id}`}
            aria-labelledby={`favourites-tab-${currentTab.id}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap justify-center gap-6"
          >
            {products.length === 0 ? (
              <p className="text-sm text-ink-muted">No products in this group yet.</p>
            ) : null}
            {products.map((product, index) => (
              <div key={product.id} className="w-[19.5rem] max-w-full shrink-0">
                <ProductCard product={product} colorIndex={index} />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
