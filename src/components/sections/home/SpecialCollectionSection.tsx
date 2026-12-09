import { Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ProductCard } from "@/components/shop/ProductCard";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRODUCTS_DATA } from "@/data/products";

export function SpecialCollectionSection() {
  const specialItems = PRODUCTS_DATA.filter((p) => p.isSpecialCollection);

  return (
    <section className="border-b border-parchment bg-ivory py-20 sm:py-28">
      <Container className="space-y-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <ScrollReveal className="space-y-4">
            <Badge tone="forest">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Seasonal &amp; Rare Harvests
            </Badge>
            <SectionHeading
              eyebrow="Our Special Pahadi Collection"
              title="Foraged &amp; Small-Batch Reserves"
              subtitle="Limited-window Himalayan treasures — wild fiddlehead ferns, spring Buransh petals, and Kotgarh orchard plums."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="max-w-xs font-mono text-xs leading-relaxed text-ink-muted uppercase">
              Harvested once a year · Numbered glass jars
            </p>
          </ScrollReveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialItems.map((product, index) => (
            <ScrollReveal key={product.id} delay={index * 0.1}>
              <ProductCard product={product} tone="cream" />
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
