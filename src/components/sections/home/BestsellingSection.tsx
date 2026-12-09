import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ProductCard } from "@/components/shop/ProductCard";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRODUCTS_DATA } from "@/data/products";

export function BestsellingSection() {
  const bestsellers = PRODUCTS_DATA.filter((p) => p.isBestseller);

  return (
    <section className="border-b border-parchment bg-cream/40 py-20 sm:py-28">
      <Container className="space-y-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Bestselling Products"
              title="Most Loved Mountain Jars"
              subtitle="Our highest-repeat jars across Indian kitchens — packed fresh to order in reusable glass."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <LinkButton href="/shop" variant="outline" size="md">
              Shop All Jars
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </ScrollReveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.map((product, index) => (
            <ScrollReveal key={product.id} delay={index * 0.08}>
              <ProductCard product={product} tone="ivory" />
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
