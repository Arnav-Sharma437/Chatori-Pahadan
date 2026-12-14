"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { fetchStoreCategories, type StoreCategory } from "@/lib/storeApi";
import { useEffect, useState } from "react";

interface EditorialCategory {
  id: string;
  name: string;
  shopCategory: string;
  origin: string;
  description: string;
  image: string;
}

const EDITORIAL_CATEGORIES: EditorialCategory[] = [
  {
    id: "pahadi-achaar",
    name: "Pahadi Achar",
    shopCategory: "Pickles",
    origin: "Kangra & Kullu",
    description:
      "Sun-cured for 21 days in cold-pressed kachi ghani mustard oil with heirloom chillies, hill garlic, and wild galgal.",
    image: "/images/achaar-jar-hero.jpg",
  },
  {
    id: "desi-ghee",
    name: "Desi Ghee",
    shopCategory: "Desi Ghee",
    origin: "Chamba & Spiti",
    description:
      "Slow-churned A2 Bilona cultured ghee from free-grazing Himalayan Badri cows nourished on alpine herbs.",
    image: "/images/chutney-preserves.jpg",
  },
  {
    id: "mustard-mushroom",
    name: "Mustard Mushroom",
    shopCategory: "Mushrooms",
    origin: "Tirthan & Naggar",
    description:
      "Shade-dried wild Himalayan Guchhi morels and oak-log cultivated mountain mushrooms cured for deep woodland umami.",
    image: "/images/hero-himalayan-pantry.jpg",
  },
  {
    id: "pahadi-specials",
    name: "Pahadi Specials",
    shopCategory: "Pahadi Specials",
    origin: "Kinnaur & Shimla",
    description:
      "Wild Kinnauri apricot chutneys, spring Buransh rhododendron honey, smoked plum relishes, and sil-batta Timur salts.",
    image: "/images/chutney-preserves.jpg",
  },
];

export function CategoriesPageView() {
  const [liveCategories, setLiveCategories] = useState<StoreCategory[] | null>(null);

  useEffect(() => {
    fetchStoreCategories().then(setLiveCategories);
  }, []);

  const categories: EditorialCategory[] = liveCategories
    ? liveCategories.map((category) => ({
        id: String(category.id),
        name: category.name,
        shopCategory: category.slug,
        origin: category.subtitle || "Himachal Pradesh",
        description: category.description || "Browse this collection in the shop.",
        image: category.image || "/images/hero-himalayan-pantry.jpg",
      }))
    : EDITORIAL_CATEGORIES;

  return (
    <>
      {/* Editorial Heading */}
      <section className="relative overflow-hidden border-b border-parchment bg-cream/55 py-16 sm:py-24">
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl space-y-4"
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-chilli uppercase">
              Curated Collections
            </p>
            <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-6xl">
              Explore the Himachali Pantry by Craft
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Every collection is rooted in a distinct altitude and season of
              Himachal Pradesh. Select a category below to browse its jars.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Visual Category Cards */}
      <section className="relative overflow-hidden bg-ivory py-16 sm:py-24">
        <Container className="relative z-10">
          <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
            {categories.map((category, index) => (
              <ScrollReveal
                key={category.id}
                delay={index * 0.08}
                distance={28}
              >
                <Link
                  href={`/shop?category=${encodeURIComponent(category.shopCategory)}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-parchment bg-cream/35 transition-all duration-500 hover:-translate-y-1.5 hover:border-chilli/40 hover:bg-cream/65 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
                        {category.origin}
                      </p>
                      <h2 className="font-display text-3xl font-semibold text-ink transition-colors group-hover:text-chilli sm:text-4xl">
                        {category.name}
                      </h2>
                      <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                        {category.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-parchment pt-5">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-chilli uppercase">
                        Explore Collection
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
