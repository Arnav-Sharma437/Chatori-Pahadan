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
      {/* Top Flowing Wave Transition + Statement Band (Mirchiwalla-inspired) */}
      <div className="relative bg-ivory pt-4">
        <FlowingWave fillClass="text-chilli" flip duration={20} />

        <div className="relative py-14 sm:py-20">
          <HimalayanBackdrop variant="botanical" />
          {/* Scroll-rotating garnishes */}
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

          <Container className="text-center">
            <ScrollReveal>
              <h2 className="mx-auto max-w-4xl font-display text-4xl leading-[1.02] font-bold tracking-tight text-ink uppercase sm:text-6xl lg:text-7xl">
                Himachal in a Jar. Four Valleys, Endless Flavour.
              </h2>
            </ScrollReveal>
          </Container>
        </div>

        <FlowingWave fillClass="text-chilli" duration={18} />
      </div>

      {/* Bold Chilli-Red Bestselling Product Showcase */}
      <section className="relative overflow-hidden bg-chilli py-16 text-ivory sm:py-24">
        <HimalayanBackdrop variant="dark-botanical" />
        <Container className="relative z-10 space-y-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <ScrollReveal className="space-y-2">
              <p className="text-xs font-bold tracking-[0.22em] text-mustard-soft uppercase">
                Bestselling Products
              </p>
              <h3 className="font-display text-4xl leading-none font-bold tracking-tight uppercase sm:text-6xl">
                Meet the Mountain Bestsellers
              </h3>
              <p className="max-w-xl text-base text-ivory/85 sm:text-lg">
                Sun-cured in Kangra and Kullu — big flavour, honest ingredients,
                and reusable glass jars.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="flex items-center gap-5">
              <PopStarburst
                label="PAHADI"
                sublabel="HEAT!"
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
        <FlowingWave fillClass="text-chilli" flip duration={22} />
      </div>
    </div>
  );
}
