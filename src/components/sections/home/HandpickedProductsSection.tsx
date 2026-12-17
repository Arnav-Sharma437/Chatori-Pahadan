"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { useEffect, useState } from "react";
import { useMarquee } from "@/components/shop/useMarquee";
import { Container } from "@/components/ui/Container";
import type { ShopProduct } from "@/data/shopCatalog";
import { useStorefront } from "@/components/store/StorefrontProvider";
import { fetchStoreProducts } from "@/lib/storeApi";
import { cn } from "@/lib/cn";
import { formatINR } from "@/utils/format";

const FRAME_BACKDROPS = ["bg-cream"] as const;

function ratingFor(reviews: { rating: number }[]) {
  if (reviews.length === 0) return 5;
  const average =
    reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  return Math.round(average);
}

/**
 * Horizontal handpicked slider placed directly under the campaign banners.
 */
export function HandpickedProductsSection() {
  const { sections } = useStorefront();
  const section = sections.find((item) => item.key === "handpicked");
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const { scrollerRef, nudge, pause, resume } = useMarquee(products.length > 1);

  useEffect(() => {
    fetchStoreProducts("featured=1").then((featured) => {
      if (featured.ok) setProducts(featured.items);
    });
  }, []);

  if (products.length === 0) return null;

  return (
    <section className="bg-ivory pt-8 pb-16 sm:pt-12 sm:pb-20">
      <Container className="space-y-8">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-[2.5rem]">
              {section?.title || "Handpicked Products"}
            </h2>
            <p className="text-sm text-ink-muted sm:text-base">
              {section?.description || "Special Product For You"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Previous products"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-ivory transition-colors hover:bg-forest-muted"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Next products"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-ivory transition-colors hover:bg-forest-muted"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)]">
        <div
          ref={scrollerRef}
          onMouseEnter={pause}
          onMouseLeave={resume}
          className="flex gap-5 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {[0, 1].flatMap((copy) => products.map((product, index) => {
            const stars = ratingFor(product.reviews);
            return (
              <Link
                key={`${copy}-${product.id}`}
                href={`/shop/${product.slug}`}
                data-marquee-card
                className="group w-[19.5rem] max-w-full shrink-0"
              >
                <article>
                  <div
                    className={cn(
                      "relative aspect-square overflow-hidden rounded-2xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-lg",
                      FRAME_BACKDROPS[index % FRAME_BACKDROPS.length]
                    )}
                  >
                    <Image
                      src={product.image_url}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 24vw"
                      className="object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="px-1 pt-3 text-center">
                    {product.reviews.length > 0 ? (
                      <div className="mb-2 flex items-center justify-center gap-0.5 text-forest">
                        {Array.from({ length: 5 }).map((_, starIndex) => (
                          <Star
                            key={starIndex}
                            className={cn(
                              "h-3.5 w-3.5",
                              starIndex < stars
                                ? "fill-forest text-forest"
                                : "fill-transparent text-forest/35"
                            )}
                            aria-hidden="true"
                          />
                        ))}
                        <span className="sr-only">{stars} out of 5 stars</span>
                      </div>
                    ) : null}
                    <h3 className="mt-2.5 line-clamp-2 font-display text-sm leading-snug font-medium text-ink sm:text-base">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-muted">
                      <span>From {formatINR(product.price)}</span>
                      {product.compare_at_price ? (
                        <span className="ml-2 text-ink-muted/70 line-through">
                          {formatINR(product.compare_at_price)}
                        </span>
                      ) : null}
                    </p>
                  </div>
                </article>
              </Link>
            );
          }))}
        </div>
        </div>
      </Container>
    </section>
  );
}
