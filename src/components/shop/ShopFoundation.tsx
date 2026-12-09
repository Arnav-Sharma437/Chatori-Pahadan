import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ShopFoundation() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="space-y-8">
        <ScrollReveal className="space-y-4">
          <Badge tone="chilli">Storefront Module</Badge>
          <SectionHeading
            eyebrow="Shop"
            title="The Himachali Pantry"
            subtitle="Modular shop foundation ready for product catalog, filtering, and small-batch jar listings."
          />
        </ScrollReveal>
      </Container>
    </section>
  );
}
