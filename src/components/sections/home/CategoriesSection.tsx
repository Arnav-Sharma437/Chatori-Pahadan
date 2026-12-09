import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CATEGORIES_DATA } from "@/data/products";

export function CategoriesSection() {
  return (
    <section className="border-b border-parchment bg-ivory py-20 sm:py-28">
      <Container className="space-y-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Shop by Categories"
              title="Curated from Orchard, Forest & Hearth"
              subtitle="Explore four distinct pillars of the Himachali pantry — from fiery winter pickles to wildflower honey."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-chilli uppercase underline-offset-4 hover:underline"
            >
              View All Collections
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES_DATA.map((category, index) => (
            <ScrollReveal key={category.slug} delay={index * 0.08}>
              <Link
                href={`/categories#${category.slug}`}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl border border-parchment bg-cream p-6"
              >
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent transition-opacity duration-300 group-hover:from-ink/90" />

                <div className="relative z-10 space-y-2 text-ivory">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-mustard px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-ink uppercase">
                      {category.itemCount}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/30 bg-ivory/10 backdrop-blur-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="font-display text-3xl font-semibold">
                    {category.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-ivory/80">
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
