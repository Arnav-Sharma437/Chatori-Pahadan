import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";

const CAMPAIGN_BANNERS = [
  {
    src: "/images/banner-traditional-pickles.jpg",
    alt: "HimSwad traditional pickles from the Himalayas: mango, lemon, and red chilli",
    href: "/shop",
  },
  {
    src: "/images/banner-authentic-pahadi-pickles.jpg",
    alt: "HimSwad authentic Pahadi pickles, tradition in every jar",
    href: "/shop",
  },
] as const;

/**
 * Full-width campaign banners stacked under the pahadi favourites.
 */
export function HomeCampaignBanners() {
  return (
    <section aria-label="HimSwad pickle collections" className="bg-ivory pb-16 sm:pb-24">
      <Container className="flex flex-col gap-5 sm:gap-7">
        {CAMPAIGN_BANNERS.map((banner, index) => (
          <ScrollReveal key={banner.src} delay={index * 0.08}>
            <Link
              href={banner.href}
              className="group block overflow-hidden rounded-2xl bg-cream shadow-[0_20px_44px_-28px_rgba(31,23,18,0.55)] ring-1 ring-ink/10 transition-shadow duration-500 hover:shadow-[0_28px_54px_-24px_rgba(31,23,18,0.45)]"
            >
              <Image
                src={banner.src}
                alt={banner.alt}
                width={1774}
                height={887}
                sizes="(max-width: 1440px) 92vw, 1344px"
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />
            </Link>
          </ScrollReveal>
        ))}
      </Container>
    </section>
  );
}
