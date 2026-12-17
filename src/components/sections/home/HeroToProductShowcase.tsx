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
    <section className="banner-bleed relative w-full">
      <PublishedBanners banners={heroBanners} variant="hero" />
    </section>
  );
}
