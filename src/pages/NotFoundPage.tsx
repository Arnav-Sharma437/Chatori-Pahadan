import { DocumentTitle } from "@/components/DocumentTitle";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function NotFoundPage({ title = "Page not found" }: { title?: string }) {
  return (
    <section className="bg-ivory py-24">
      <DocumentTitle title={title} description="That page is not in the HimSwad pantry." />
      <Container className="mx-auto max-w-xl text-center">
        <p className="text-xs font-semibold tracking-[0.22em] text-chilli uppercase">HimSwad</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-ink">{title}</h1>
        <p className="mt-3 text-sm text-ink-muted">
          The jar you asked for is not on this shelf.
        </p>
        <div className="mt-8">
          <LinkButton href="/shop" variant="secondary" size="md">
            Back to the shop
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
