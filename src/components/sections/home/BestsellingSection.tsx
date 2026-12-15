import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { FlowingWave } from "@/components/motion/FlowingWave";
import { ScrollGarnish } from "@/components/motion/ScrollGarnish";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ProductCard } from "@/components/shop/ProductCard";
import { useStorefront } from "@/components/store/StorefrontProvider";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PopStarburst } from "@/components/ui/PopArt";
import type { ShopProduct } from "@/data/shopCatalog";
import { fetchStoreProducts } from "@/lib/storeApi";
import type { Product } from "@/types/product";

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
    isBestseller: true,
  };
}

export function BestsellingSection() {
  const { sections } = useStorefront();
  const section = sections.find((item) => item.key === "bestsellers");
  const [bestsellers, setBestsellers] = useState<Product[]>([]);

  useEffect(() => {
    fetchStoreProducts("bestseller=1").then((result) => {
      if (result.ok) setBestsellers(result.items.slice(0, 3).map(toCard));
    });
  }, []);

  return (
    <div className="relative overflow-x-clip">
      {/* Top Statement Band */}
      <div className="relative bg-ivory">
        <FlowingWave fillClass="text-forest" flip duration={22} />

        <div className="relative py-16 sm:py-20">
          <ScrollGarnish
            variant="achaar-bowl"
            degrees={320}
            className="absolute -top-6 left-4 z-20 h-20 w-20 sm:left-12 sm:h-28 sm:w-28"
          />
          <ScrollGarnish
            variant="nimbu"
            degrees={-380}
            className="absolute -bottom-8 right-4 z-20 h-20 w-20 sm:right-14 sm:h-28 sm:w-28"
          />

          <Container className="relative z-10 text-center">
            <ScrollReveal className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.24em] text-chilli uppercase">
                Wild &amp; Pure · Himachal Pradesh
              </p>
              <h2 className="mx-auto max-w-4xl font-display text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Four Valleys in a Jar, Sun-Cured the Pahadi Way.
              </h2>
            </ScrollReveal>
          </Container>
        </div>

        {/* Seamless wave into Deep Forest Green */}
        <FlowingWave fillClass="text-forest" duration={20} />
      </div>

      {/* Deep Deodar Forest Green Bestselling Showcase */}
      <section className="relative bg-forest pt-16 text-ivory sm:pt-24">
        <Container className="relative z-10 space-y-12 pb-16 sm:pb-24">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <ScrollReveal className="space-y-2.5">
              <p className="text-xs font-semibold tracking-[0.22em] text-mustard-soft uppercase">
                Bestselling Provisions
              </p>
              <h3 className="font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
                {section?.title || "Most Loved Mountain Jars"}
              </h3>
              <p className="max-w-xl text-base text-ivory/80 sm:text-lg">
                {section?.description || "Handcrafted in small batches across Kangra, Kullu, and Kinnaur — honest ingredients sealed in reusable glass."}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="flex items-center gap-5">
              <PopStarburst
                label="Wild &"
                sublabel="Pure"
                tone="mustard"
                className="hidden rotate-6 sm:inline-flex"
              />
              <LinkButton href="/shop" variant="mustard" size="lg">
                Shop All Jars
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </ScrollReveal>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {bestsellers.length === 0 ? (
              <p className="text-sm text-ivory/80">No best sellers have been marked yet.</p>
            ) : null}
            {bestsellers.map((product, index) => (
              <ScrollReveal
                key={product.id}
                delay={index * 0.08}
                className="w-[19.5rem] max-w-full shrink-0"
              >
                <ProductCard product={product} colorIndex={index} />
              </ScrollReveal>
            ))}
          </div>
        </Container>

        {/* Seamless wave directly from forest into cream below (zero gap) */}
        <FlowingWave fillClass="text-cream" duration={24} />
      </section>
    </div>
  );
}
