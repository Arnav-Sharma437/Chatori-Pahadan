import { DocumentTitle } from "@/components/DocumentTitle";
import { Container } from "@/components/ui/Container";

export function BlogPage() {
  return (
    <>
      <DocumentTitle
        title="Blog"
        description="Stories from Himachal Pradesh — sun-curing traditions, mountain foraging, and Pahadi recipes from HimSwad."
      />
      <section className="border-b border-parchment bg-cream/55 py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-[0.22em] text-chilli uppercase">
              HimSwad Journal
            </p>
            <h1 className="font-display text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-6xl">
              Notes from the Himachal Kitchen
            </h1>
            <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
              Stories of heirloom recipes, seasonal mountain foraging, and the
              women-led kitchens behind every HimSwad jar.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <p className="text-sm text-ink">No stories have been published yet.</p>
        </Container>
      </section>
    </>
  );
}
