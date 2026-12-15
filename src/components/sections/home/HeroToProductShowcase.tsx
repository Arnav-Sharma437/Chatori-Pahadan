import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { CategoriesSection } from "@/components/sections/home/CategoriesSection";
import { HomeCampaignBanners } from "@/components/sections/home/HomeCampaignBanners";
import { MountainStorySection } from "@/components/sections/home/MountainStorySection";
import { PahadiFavouritesSection } from "@/components/sections/home/PahadiFavouritesSection";
import { PopMarquee } from "@/components/ui/PopArt";
import { PublishedBanners } from "@/components/store/PublishedBanners";
import { usePlacementBanners, useSectionVisible } from "@/components/store/StorefrontProvider";

/**
 * Hero banner, benefits marquee, mountain story, favourites, and campaign banners.
 */
export function HeroToProductShowcase() {
  const hero = useSectionVisible("hero");
  const marquee = useSectionVisible("marquee");
  const categories = useSectionVisible("categories");
  const story = useSectionVisible("story");
  const favourites = useSectionVisible("favourites");
  const campaign = useSectionVisible("campaign");
  const heroBanners = usePlacementBanners("hero");

  return (
    <div className="relative overflow-x-clip">
      {hero ? (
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
      ) : null}

      {marquee ? <PopMarquee /> : null}
      {categories ? <CategoriesSection /> : null}
      {story ? <MountainStorySection /> : null}
      {favourites ? <PahadiFavouritesSection /> : null}
      {campaign ? <HomeCampaignBanners /> : null}
    </div>
  );
}
