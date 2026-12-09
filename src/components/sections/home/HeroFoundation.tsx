import { ArrowRight, Sparkles } from "lucide-react";
import { ParallaxFrame } from "@/components/motion/ParallaxFrame";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND, FEATURED_CATEGORIES } from "@/lib/constants";

export function HeroFoundation() {
  return (
    <>
      <section className="relative overflow-hidden py-16 sm:py-24 lg:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <ScrollReveal className="space-y-7 lg:col-span-7">
              <Badge tone="mustard">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Small-Batch Himachali Pantry
              </Badge>

              <h1 className="font-display text-5xl leading-[1.04] font-semibold tracking-tight text-ink sm:text-6xl lg:text-7xl">
                {BRAND.tagline}
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {BRAND.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <LinkButton href="/shop" variant="primary" size="lg">
                  Explore Pantry
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
                <LinkButton href="/categories" variant="outline" size="lg">
                  Browse Categories
                </LinkButton>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15} className="lg:col-span-5">
              <ParallaxFrame className="rounded-3xl border border-parchment bg-cream p-6 shadow-sm">
                <div className="flex aspect-[4/5] flex-col justify-between rounded-2xl border border-dashed border-forest/25 bg-ivory/70 p-8">
                  <span className="font-mono text-xs tracking-[0.2em] text-forest uppercase">
                    Editorial Photography Slot
                  </span>
                  <div className="space-y-2">
                    <p className="font-display text-2xl font-semibold text-ink">
                      Sun-cured in Kangra &amp; Kullu
                    </p>
                    <p className="text-sm text-ink-muted">
                      Placeholder frame prepared for authentic Himalayan food photography and scroll-linked parallax.
                    </p>
                  </div>
                </div>
              </ParallaxFrame>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="border-t border-parchment bg-cream/45 py-16 sm:py-20">
        <Container className="space-y-10">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Pantry Foundations"
              title="Crafted in the High Valleys"
              subtitle="Scalable section modules ready for product storytelling, category showcases, and interactive scroll choreography."
            />
          </ScrollReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_CATEGORIES.map((category, index) => (
              <ScrollReveal
                key={category.slug}
                delay={index * 0.08}
                className="rounded-2xl border border-parchment bg-ivory p-6 transition-colors hover:border-chilli/40"
              >
                <p className="font-mono text-xs tracking-widest text-chilli uppercase">
                  0{index + 1}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {category.subtitle}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
