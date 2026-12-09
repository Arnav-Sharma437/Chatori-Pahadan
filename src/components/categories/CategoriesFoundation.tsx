import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FEATURED_CATEGORIES } from "@/lib/constants";

export function CategoriesFoundation() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="space-y-12">
        <ScrollReveal className="space-y-4">
          <Badge tone="forest">Collections</Badge>
          <SectionHeading
            eyebrow="Categories"
            title="Flavours by Region & Craft"
            subtitle="Structured category views for sun-cured achaar, orchard chutneys, mountain spices, and preserves."
          />
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {FEATURED_CATEGORIES.map((category, index) => (
            <ScrollReveal
              key={category.slug}
              delay={index * 0.08}
              className="rounded-2xl border border-parchment bg-cream/60 p-8"
            >
              <span className="font-mono text-xs tracking-widest text-chilli uppercase">
                {category.slug}
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
                {category.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {category.subtitle}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
