import Image from "next/image";
import { ParallaxFrame } from "@/components/motion/ParallaxFrame";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { HimalayanBackdrop } from "@/components/ui/HimalayanBackdrop";

const PILLARS = [
  {
    title: "21-Day Terrace Sun Cure",
    body: "No industrial boilers or acetic acid. Every martaban sits under crisp Kangra winter sun until spices bloom naturally.",
  },
  {
    title: "Single-Origin Mountain Harvest",
    body: "Sourced directly from orchard families in Kinnaur, Kullu, and Chamba at fair harvest-gate prices.",
  },
  {
    title: "Women-Led Pahadi Kitchens",
    body: "Hand-chopped, hand-stuffed, and stone-ground by local women’s collectives preserving grandmother recipes.",
  },
] as const;

export function BrandStorySection() {
  return (
    <section
      id="our-story"
      className="relative overflow-hidden border-b border-parchment bg-cream/65 py-20 sm:py-28"
    >
      <HimalayanBackdrop variant="botanical" />
      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-6">
            <ParallaxFrame
              offset={24}
              className="overflow-hidden rounded-2xl border border-parchment bg-ivory"
            >
              <div className="relative aspect-[4/4.4] w-full">
                <Image
                  src="/images/hero-himalayan-pantry.jpg"
                  alt="Artisanal Himachali achaar jars, dried red chillies, and golden mustard oil"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ParallaxFrame>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="space-y-8 lg:col-span-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.22em] text-chilli uppercase">
                Our Heritage
              </p>
              <h2 className="font-display text-3xl leading-tight font-semibold text-ink sm:text-5xl">
                Born on Sunlit Terraces of Himachal
              </h2>
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                In Himachal, winter begins when glass jars line the slate roofs
                — filled with crimson Kangra chillies, wild mountain lemons,
                and mustard oil pressed fresh at the village kolhu.
              </p>
            </div>

            <div className="space-y-3">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="glass-ivory rounded-2xl border border-parchment p-5"
                >
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
