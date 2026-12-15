import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { Container } from "@/components/ui/Container";
import { PublishedBanners } from "@/components/store/PublishedBanners";
import { usePlacementBanners } from "@/components/store/StorefrontProvider";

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
 * Campaign banners in a balanced flex row under the pahadi favourites.
 */
export function HomeCampaignBanners() {
  const banners = usePlacementBanners("campaign");

  return (
    <section aria-label="HimSwad pickle collections" className="bg-ivory pb-4 sm:pb-6">
      <Container>
        {banners && banners.length > 0 ? (
          <PublishedBanners banners={banners} variant="campaign" />
        ) : (
        <div className="flex flex-col gap-4 sm:gap-5 lg:flex-row lg:items-stretch">
          {CAMPAIGN_BANNERS.map((banner) => (
            <Link
              key={banner.src}
              href={banner.href}
              className="group block min-w-0 flex-1 overflow-hidden rounded-2xl bg-cream shadow-[0_20px_44px_-28px_rgba(31,23,18,0.55)] ring-1 ring-ink/10 transition-shadow duration-500 hover:shadow-[0_28px_54px_-24px_rgba(31,23,18,0.45)]"
            >
              <Image
                src={banner.src}
                alt={banner.alt}
                width={1774}
                height={887}
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />
            </Link>
          ))}
        </div>
        )}
      </Container>
    </section>
  );
}
