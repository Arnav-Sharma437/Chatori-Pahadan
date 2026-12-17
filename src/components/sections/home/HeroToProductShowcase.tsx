import { PublishedBanners } from "@/components/store/PublishedBanners";
import { usePlacementBanners } from "@/components/store/StorefrontProvider";

/**
 * Homepage hero. Only banners saved in the admin are shown.
 * An empty placement stays blank.
 */
export function HeroToProductShowcase() {
  const heroBanners = usePlacementBanners("hero");

  if (!heroBanners || heroBanners.length === 0) return null;

  return (
    <div className="relative overflow-x-clip bg-ivory px-4 py-4 sm:px-6">
      <section className="relative mx-auto w-full max-w-[1440px] overflow-hidden rounded-2xl">
        <PublishedBanners banners={heroBanners} variant="hero" />
      </section>
    </div>
  );
}
