import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { PublishedBanners } from "@/components/store/PublishedBanners";
import { usePlacementBanners } from "@/components/store/StorefrontProvider";

/**
 * Homepage hero. Published banners replace the still image.
 */
export function HeroToProductShowcase() {
  const heroBanners = usePlacementBanners("hero");

  return (
    <div className="relative overflow-x-clip">
      <section className="relative w-full bg-ivory">
        {heroBanners && heroBanners.length > 0 ? (
          <PublishedBanners banners={heroBanners} variant="hero" />
        ) : (
        <Link
          href="/shop"
          aria-label="Shop New From The Himalayas"
          className="block w-full"
        >
          <div className="relative h-[360px] w-full overflow-hidden sm:h-[480px] lg:h-[600px] xl:h-[640px]">
            <Image
              src="/images/hero-banner-lemon.png"
              alt="New from the Himalayas — HimSwad small-batch mountain provisions"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </Link>
        )}
      </section>
    </div>
  );
}
