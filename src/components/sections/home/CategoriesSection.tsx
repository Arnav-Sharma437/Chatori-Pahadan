import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ScrollGarnish } from "@/components/motion/ScrollGarnish";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { HimalayanBackdrop } from "@/components/ui/HimalayanBackdrop";
import { CATEGORIES_DATA } from "@/data/products";

export function CategoriesSection() {
  return (
    <section className="relative overflow-x-clip border-b border-parchment bg-ivory py-20 sm:py-28">
      <HimalayanBackdrop variant="botanical" />
      <ScrollGarnish
        variant="nimbu"
        degrees={300}
        className="absolute top-12 left-6 z-10 hidden h-20 w-20 lg:block"
      />

      <Container className="relative z-10 space-y-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <ScrollReveal className="space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.22em] text-chilli uppercase">
              Shop by Categories
            </p>
            <h2 className="font-display text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
              From Orchard, Forest &amp; Hearth
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Four distinct pillars of the Himachali pantry — from sun-cured
              pickles to raw wildflower honey.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold tracking-wider text-chilli uppercase underline-offset-4 hover:underline"
            >
              View All Collections
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES_DATA.map((category, index) => (
            <ScrollReveal key={category.slug} delay={index * 0.08}>
              <Link
                href={`/categories#${category.slug}`}
                className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl border border-parchment bg-cream p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />

                <div className="relative z-10 space-y-2 text-ivory">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-mustard-soft/95 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-ink uppercase">
                      {category.itemCount}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/40 bg-ivory/15 backdrop-blur-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {category.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ivory/85">
                    {category.subtitle}
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
