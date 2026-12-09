import { Leaf, Sun, Users } from "lucide-react";
import Image from "next/image";
import { ParallaxFrame } from "@/components/motion/ParallaxFrame";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";

const PILLARS = [
  {
    icon: Sun,
    title: "21-Day Terrace Sun Cure",
    body: "No industrial boilers or acetic acid. Every martaban sits under crisp Kangra winter sun until spices bloom naturally.",
  },
  {
    icon: Leaf,
    title: "Single-Origin Mountain Harvest",
    body: "We source directly from orchard families in Kinnaur, Kullu, and Chamba at fair harvest-gate prices.",
  },
  {
    icon: Users,
    title: "Women-Led Pahadi Kitchens",
    body: "Hand-chopped, hand-stuffed, and stone-ground by local women’s collectives preserving grandmother recipes.",
  },
] as const;

export function BrandStorySection() {
  return (
    <section
      id="our-story"
      className="border-b border-parchment bg-cream/65 py-20 sm:py-28"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-6">
            <ParallaxFrame
              offset={28}
              className="rounded-[2rem] border border-parchment bg-ivory p-3 shadow-md sm:p-4"
            >
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/images/hero-himalayan-pantry.jpg"
                  alt="Artisanal Himachali achaar jars, dried red chillies, and golden mustard oil"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-ivory">
                  <span className="font-mono text-xs tracking-[0.2em] uppercase">
                    Palampur Terrace · 1,472m
                  </span>
                  <span className="rounded-full bg-ivory/20 px-3 py-1 font-mono text-[11px] backdrop-blur-xs">
                    Est. Himachal
                  </span>
                </div>
              </div>
            </ParallaxFrame>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="space-y-8 lg:col-span-6">
            <div className="space-y-4">
              <Badge tone="chilli">Our Heritage</Badge>
              <h2 className="font-display text-4xl leading-tight font-semibold text-ink sm:text-5xl">
                Born on Sunlit Stone Terraces, Sealed for Your Table.
              </h2>
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                In Himachal, winter begins when glass jars line the slate roofs
                — filled with crimson Kangra chillies, wild mountain lemons,
                and mustard oil pressed fresh at the village kolhu.{" "}
                <strong className="font-semibold text-ink">
                  Chatori Pahadan
                </strong>{" "}
                keeps that unhurried rhythm alive.
              </p>
            </div>

            <div className="space-y-4">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex gap-4 rounded-2xl border border-parchment bg-ivory/90 p-5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-mustard-soft">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
