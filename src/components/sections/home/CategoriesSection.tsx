import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CATEGORIES_DATA } from "@/data/products";
import { cn } from "@/lib/cn";

const FRAME_BACKDROPS = [
  "bg-[#E8CDB8]",
  "bg-[#C45A4A]",
  "bg-[#7E8F62]",
  "bg-[#9E3B3B]",
] as const;

export function CategoriesSection() {
  return (
    <section className="bg-ivory py-16 sm:py-20">
      <Container className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-[2.5rem]">
              Shop by Categories
            </h2>
            <p className="text-sm text-ink-muted sm:text-base">
              From Orchard, Forest &amp; Hearth
            </p>
          </div>

          <Link
            href="/categories"
            className="text-sm font-medium text-forest underline-offset-4 transition-colors hover:text-forest-muted hover:underline"
          >
            View All Collections
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {CATEGORIES_DATA.map((category, index) => (
            <Link
              key={category.slug}
              href={`/categories#${category.slug}`}
              className="group"
            >
              <div
                className={cn(
                  "relative aspect-square overflow-hidden rounded-2xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-lg",
                  FRAME_BACKDROPS[index % FRAME_BACKDROPS.length]
                )}
              >
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="px-1 pt-4 text-center">
                <h3 className="font-display text-base leading-snug font-medium text-ink transition-colors group-hover:text-forest sm:text-lg">
                  {category.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-ink-muted">
                  {category.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
