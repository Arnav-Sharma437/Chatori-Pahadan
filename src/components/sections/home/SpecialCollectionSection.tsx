import { ScrollGarnish } from "@/components/motion/ScrollGarnish";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ProductCard } from "@/components/shop/ProductCard";
import { Container } from "@/components/ui/Container";
import { HimalayanBackdrop } from "@/components/ui/HimalayanBackdrop";
import { PRODUCTS_DATA } from "@/data/products";

export function SpecialCollectionSection() {
  const specialItems = PRODUCTS_DATA.filter((p) => p.isSpecialCollection);

  return (
    <section className="relative overflow-x-clip border-b border-parchment bg-cream/55 py-20 sm:py-28">
      <HimalayanBackdrop variant="peaks" />
      <ScrollGarnish
        variant="chilli"
        degrees={260}
        className="absolute top-10 right-6 z-10 hidden h-20 w-20 md:block lg:right-14"
      />

      <Container className="relative z-10 space-y-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <ScrollReveal className="space-y-3">
            <p className="text-xs font-bold tracking-[0.22em] text-chilli uppercase">
              Our Special Pahadi Collection
            </p>
            <h2 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-ink uppercase sm:text-6xl">
              Foraged &amp; Small-Batch Reserves
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Limited-window Himalayan treasures — wild fiddlehead ferns, spring
              Buransh petals, and Kotgarh orchard plums.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {specialItems.map((product, index) => (
            <ScrollReveal key={product.id} delay={index * 0.1}>
              <ProductCard product={product} colorIndex={index + 1} />
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
