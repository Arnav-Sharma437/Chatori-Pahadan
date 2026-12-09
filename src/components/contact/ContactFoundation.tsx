import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactFoundation() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="space-y-8">
        <ScrollReveal className="space-y-4">
          <Badge tone="mustard">Connect</Badge>
          <SectionHeading
            eyebrow="Contact"
            title="Write to the Mountain Kitchen"
            subtitle="Contact module foundation for wholesale inquiries, gifting orders, and customer support."
          />
        </ScrollReveal>
      </Container>
    </section>
  );
}
