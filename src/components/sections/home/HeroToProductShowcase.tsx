import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { CategoriesSection } from "@/components/sections/home/CategoriesSection";
import { HomeCampaignBanners } from "@/components/sections/home/HomeCampaignBanners";
import { MountainStorySection } from "@/components/sections/home/MountainStorySection";
import { PahadiFavouritesSection } from "@/components/sections/home/PahadiFavouritesSection";
import { PopMarquee } from "@/components/ui/PopArt";

/**
 * Hero banner, benefits marquee, mountain story, favourites, and campaign banners.
 */
export function HeroToProductShowcase() {
  return (
    <div className="relative overflow-x-clip">
      {/* Full-Width Clean Hero Banner */}
      <section className="relative w-full bg-ivory">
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
      </section>

      <PopMarquee />
      <CategoriesSection />
      <MountainStorySection />
      <PahadiFavouritesSection />
      <HomeCampaignBanners />
    </div>
  );
}
