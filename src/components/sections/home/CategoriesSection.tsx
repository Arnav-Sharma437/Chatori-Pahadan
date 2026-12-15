"use client";

import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { fetchStoreCategories } from "@/lib/storeApi";
import { useStorefront } from "@/components/store/StorefrontProvider";

/**
 * Small category circles directly under the marquee.
 * Once they scroll away, the names stick beneath the menu as plain text.
 */
export function CategoriesSection() {
  const { featuredCategories, loaded } = useStorefront();
  const [published, setPublished] = useState<Array<{ slug: string; title: string; image: string; href: string }>>([]);

  useEffect(() => {
    fetchStoreCategories().then((result) => {
      if (!result.ok) return;
      setPublished(result.items.map((category) => ({
        slug: category.slug,
        title: category.name,
        image: category.image || "/images/hero-himalayan-pantry.jpg",
        href: `/shop?category=${encodeURIComponent(category.slug)}`,
      })));
    });
  }, []);

  const categories = (featuredCategories.length > 0
    ? featuredCategories.map((category) => ({
        slug: category.slug,
        title: category.name,
        image: category.image || "/images/hero-himalayan-pantry.jpg",
        href: `/shop?category=${encodeURIComponent(category.slug)}`,
      }))
    : published);

  const circlesRef = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(73);

  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;
    const measure = () => setHeaderHeight(header.getBoundingClientRect().height);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = circlesRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const scrolledPast =
          !entry.isIntersecting && entry.boundingClientRect.top < headerHeight;
        setStuck(scrolledPast);
      },
      { threshold: 0 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [headerHeight]);

  if (loaded && categories.length === 0) return null;

  return (
    <>
      <section ref={circlesRef} className="border-b border-parchment bg-ivory py-7 sm:py-8">
        <Container>
          <p className="text-center text-[11px] font-semibold tracking-[0.2em] text-ink-muted uppercase">
            Shop by Categories
          </p>
          <div className="mt-5 flex items-start justify-center gap-6 sm:gap-10">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={category.href}
                className="group flex w-[4.75rem] flex-col items-center gap-2.5 sm:w-24"
              >
                <span className="relative h-[4.25rem] w-[4.25rem] overflow-hidden rounded-full border border-parchment bg-cream transition-transform duration-300 group-hover:scale-105 sm:h-[4.75rem] sm:w-[4.75rem]">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    sizes="76px"
                    className="object-cover"
                  />
                </span>
                <span className="text-center text-xs leading-snug font-medium text-ink transition-colors group-hover:text-forest sm:text-[13px]">
                  {category.title}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {stuck ? (
        <div
          className="fixed inset-x-0 z-30 border-b border-parchment bg-ivory"
          style={{ top: headerHeight }}
        >
          <Container className="flex h-11 items-center justify-center gap-8 overflow-x-auto sm:gap-12">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={category.href}
                className="shrink-0 text-sm font-medium whitespace-nowrap text-ink transition-colors hover:text-forest"
              >
                {category.title}
              </Link>
            ))}
          </Container>
        </div>
      ) : null}
    </>
  );
}
