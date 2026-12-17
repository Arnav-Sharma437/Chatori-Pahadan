"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import type { ShopProduct } from "@/data/shopCatalog";
import { useStorefront } from "@/components/store/StorefrontProvider";
import { fetchStoreProducts } from "@/lib/storeApi";
import { cn } from "@/lib/cn";
import { formatINR } from "@/utils/format";

const CARD_GAP = 20;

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
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [products, setProducts] = useState<ShopProduct[]>([]);

  useEffect(() => {
    fetchStoreProducts("featured=1").then((featured) => {
      if (featured.ok) setProducts(featured.items);
    });
  }, []);
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  function sync() {
    const el = scrollerRef.current;
    const card = el?.querySelector<HTMLElement>("[data-handpicked-card]");
    if (!el || !card) return;
    const step = card.offsetWidth + CARD_GAP;
    const max = el.scrollWidth - el.clientWidth;
    const count = Math.max(1, Math.round(max / step) + 1);
    setPageCount(count);
    setPage(max <= 4 ? 0 : Math.round(el.scrollLeft / step));
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
  }

  useEffect(() => {
    sync();
    const el = scrollerRef.current;
    if (!el) return;
    const onScroll = () => sync();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [products]);

  function slide(direction: number) {
    const el = scrollerRef.current;
    const card = el?.querySelector<HTMLElement>("[data-handpicked-card]");
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * (card.offsetWidth + CARD_GAP),
      behavior: reduce ? "auto" : "smooth",
    });
  }

  function goToPage(nextPage: number) {
    const el = scrollerRef.current;
    const card = el?.querySelector<HTMLElement>("[data-handpicked-card]");
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: nextPage * (card.offsetWidth + CARD_GAP),
      behavior: reduce ? "auto" : "smooth",
    });
  }

  if (products.length === 0) return null;

  return (
    <section className="bg-ivory pt-8 pb-16 sm:pt-12 sm:pb-20">
      <Container className="space-y-8">
        <div className="flex justify-center gap-1.5">
          {Array.from({ length: pageCount }).map((_, index) => {
            const isActive = index === Math.min(page, pageCount - 1);
            return (
              <button
                key={index}
                type="button"
                aria-label={`Show product group ${index + 1}`}
                aria-current={isActive}
                onClick={() => goToPage(index)}
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  isActive ? "bg-ink" : "bg-parchment"
                )}
              />
            );
          })}
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-[2.5rem]">
              {section?.title || "Handpicked Products"}
            </h2>
            <p className="text-sm text-ink-muted sm:text-base">
              Special Product For You
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => slide(-1)}
              disabled={atStart}
              aria-label="Previous products"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-ivory transition-colors hover:bg-forest-muted disabled:cursor-default disabled:opacity-35"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => slide(1)}
              disabled={atEnd}
              aria-label="Next products"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-ivory transition-colors hover:bg-forest-muted disabled:cursor-default disabled:opacity-35"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)]">
        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product, index) => {
            const stars = ratingFor(product.reviews);
            return (
              <Link
                key={product.id}
                href={`/shop/${product.slug}`}
                data-handpicked-card
                className="group w-[19.5rem] max-w-full shrink-0 snap-start"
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
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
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
          })}
        </div>
        </div>
      </Container>
    </section>
  );
}
