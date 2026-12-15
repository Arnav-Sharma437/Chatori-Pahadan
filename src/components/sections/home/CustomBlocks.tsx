import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { Container } from "@/components/ui/Container";
import type { StoreBlock } from "@/lib/storefront";

export function CustomBlocks({ blocks }: { blocks: StoreBlock[] }) {
  if (blocks.length === 0) return null;

  return (
    <section className="bg-ivory py-16">
      <Container className="space-y-10">
        {blocks.map((block) => (
          <article key={block.id} className="grid items-center gap-6 rounded-3xl border border-parchment bg-cream/40 p-6 md:grid-cols-2">
            {block.image ? (
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-cream">
                <Image src={block.image} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
            ) : null}
            <div className="space-y-3">
              <h2 className="font-display text-3xl font-semibold text-ink">{block.title}</h2>
              {block.description ? <p className="text-sm leading-relaxed text-ink-muted">{block.description}</p> : null}
              {block.cta_text && block.cta_link ? (
                <Link href={block.cta_link} className="inline-flex text-sm font-semibold text-chilli">
                  {block.cta_text}
                </Link>
              ) : null}
            </div>
          </article>
        ))}
      </Container>
    </section>
  );
}
