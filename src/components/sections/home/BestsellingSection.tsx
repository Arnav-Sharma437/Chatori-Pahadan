import { ArrowRight } from "lucide-react";
import { FlowingWave } from "@/components/motion/FlowingWave";
import { ScrollGarnish } from "@/components/motion/ScrollGarnish";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ProductCard } from "@/components/shop/ProductCard";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HimalayanBackdrop } from "@/components/ui/HimalayanBackdrop";
import { PopStarburst } from "@/components/ui/PopArt";
import { PRODUCTS_DATA } from "@/data/products";

export function BestsellingSection() {
  const bestsellers = PRODUCTS_DATA.filter((p) => p.isBestseller).slice(0, 3);

  return (
    <div className="relative overflow-x-clip">
      {/* Top Flowing Wave Transition + Pahadi Statement Band */}
      <div className="relative bg-ivory pt-4">
        <FlowingWave fillClass="text-forest" flip duration={22} />

        <div className="relative py-16 sm:py-20">
          <HimalayanBackdrop variant="botanical" />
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

        <FlowingWave fillClass="text-forest" duration={20} />
      </div>

      {/* Deep Deodar Forest Green Bestselling Showcase */}
      <section className="relative overflow-hidden bg-forest py-16 text-ivory sm:py-24">
        <HimalayanBackdrop variant="dark-botanical" />
        <Container className="relative z-10 space-y-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <ScrollReveal className="space-y-2.5">
              <p className="text-xs font-semibold tracking-[0.22em] text-mustard-soft uppercase">
                Bestselling Provisions
              </p>
              <h3 className="font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
                Most Loved Mountain Jars
              </h3>
              <p className="max-w-xl text-base text-ivory/80 sm:text-lg">
                Handcrafted in small batches across Kangra, Kullu, and Kinnaur —
                honest ingredients sealed in reusable glass.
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

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {bestsellers.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 0.08}>
                <ProductCard product={product} colorIndex={index} />
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <div className="relative bg-ivory">
        <FlowingWave fillClass="text-forest" flip duration={24} />
      </div>
    </div>
  );
}
