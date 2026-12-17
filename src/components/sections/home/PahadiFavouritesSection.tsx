"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Award, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ProductCard } from "@/components/shop/ProductCard";
import { Container } from "@/components/ui/Container";
import { useStorefront } from "@/components/store/StorefrontProvider";
import type { ShopProduct } from "@/data/shopCatalog";
import { fetchStoreProducts } from "@/lib/storeApi";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";

const TABS = [
  { id: "featured", label: "Featured", icon: Award },
  { id: "best-sellers", label: "Best Sellers", icon: Star },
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
  const { sections } = useStorefront();
  const section = sections.find((item) => item.key === "favourites");
  const [activeTab, setActiveTab] = useState<FavouriteTabId>("featured");
  const [loaded, setLoaded] = useState(false);
  const [groups, setGroups] = useState<Record<FavouriteTabId, Product[]>>({
    "best-sellers": [],
    featured: [],
  });
  const visibleTabs = TABS.filter((tab) => groups[tab.id].length > 0);
  const currentTab = visibleTabs.find((tab) => tab.id === activeTab) ?? visibleTabs[0];
  const products = currentTab ? groups[currentTab.id] : [];

  useEffect(() => {
    Promise.all([
      fetchStoreProducts("bestseller=1"),
      fetchStoreProducts("featured=1"),
    ]).then(([bestsellers, featured]) => {
      const next = {
        "best-sellers": bestsellers.ok ? bestsellers.items.slice(0, 4).map(toCard) : [],
        featured: featured.ok ? featured.items.slice(0, 4).map(toCard) : [],
      };
      setGroups(next);
      const first = TABS.find((tab) => next[tab.id].length > 0);
      if (first) setActiveTab(first.id);
      setLoaded(true);
    });
  }, []);

  return (
    <section className="bg-ivory pt-16 pb-8 sm:pt-24 sm:pb-10">
      <Container className="space-y-10 sm:space-y-12">
        <ScrollReveal className="space-y-2 text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {section?.title || "Our Pahadi Favourites"}
          </h2>
          <p className="text-sm text-ink-muted sm:text-base">
            {section?.description || "Authentic Flavours From The Hills"}
          </p>
        </ScrollReveal>

        {loaded && visibleTabs.length > 0 ? (
        <div
          role="tablist"
          aria-label="Favourite product groups"
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {visibleTabs.map((tab) => {
            const isActive = tab.id === currentTab?.id;
            const Icon = tab.icon;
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
                  "inline-flex items-center gap-2.5 rounded-full py-1.5 pr-5 pl-1.5 text-sm font-medium transition-colors",
                  isActive ? "bg-pine text-ivory" : "bg-cream text-pine"
                )}
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-ivory text-pine">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {tab.label}
              </button>
            );
          })}
        </div>
        ) : null}

        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab?.id ?? "empty"}
            role="tabpanel"
            id={currentTab ? `favourites-panel-${currentTab.id}` : undefined}
            aria-labelledby={currentTab ? `favourites-tab-${currentTab.id}` : undefined}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap justify-center gap-6"
          >
            {loaded && products.length === 0 ? (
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
