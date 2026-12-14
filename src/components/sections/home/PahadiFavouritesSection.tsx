"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ProductCard } from "@/components/shop/ProductCard";
import { Container } from "@/components/ui/Container";
import { PRODUCTS_DATA } from "@/data/products";
import { cn } from "@/lib/cn";

const TABS = [
  {
    id: "new-arrivals",
    label: "New Arrivals",
    productIds: [
      "hs-mango-handpicked",
      "hs-mango-classic-reserve",
      "hs-blood-orange-reserve",
      "hs-mango-red",
    ],
  },
  {
    id: "best-sellers",
    label: "Best Sellers",
    productIds: ["hs-mango-pickle", "hs-blood-orange", "hs-mango-red"],
  },
  {
    id: "pickles",
    label: "Pickles",
    productIds: [
      "hs-mango-pickle",
      "hs-mango-red",
      "hs-mango-classic-reserve",
      "hs-mango-handpicked",
    ],
  },
  {
    id: "preserves",
    label: "Preserves",
    productIds: ["hs-blood-orange", "hs-blood-orange-reserve"],
  },
] as const;

type FavouriteTabId = (typeof TABS)[number]["id"];

const PRODUCTS_BY_ID = new Map(PRODUCTS_DATA.map((product) => [product.id, product]));

/**
 * Tabbed favourites grid placed under the mountain story, reusing ProductCard.
 */
export function PahadiFavouritesSection() {
  const [activeTab, setActiveTab] = useState<FavouriteTabId>("new-arrivals");
  const currentTab = TABS.find((tab) => tab.id === activeTab) ?? TABS[0];
  const products = currentTab.productIds
    .map((id) => PRODUCTS_BY_ID.get(id))
    .filter((product) => product !== undefined);

  return (
    <section className="bg-ivory pt-16 pb-16 sm:pt-24 sm:pb-24">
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
            className={cn(
              "grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8",
              products.length >= 4 && "xl:grid-cols-4",
              products.length === 3 && "xl:grid-cols-3",
              products.length <= 2 && "xl:mx-auto xl:max-w-4xl xl:grid-cols-2"
            )}
          >
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} colorIndex={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
