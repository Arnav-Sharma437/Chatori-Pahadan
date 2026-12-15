import { DocumentTitle } from "@/components/DocumentTitle";
import { BestsellingSection } from "@/components/sections/home/BestsellingSection";
import { BrandStorySection } from "@/components/sections/home/BrandStorySection";
import { CategoriesSection } from "@/components/sections/home/CategoriesSection";
import { CustomBlocks } from "@/components/sections/home/CustomBlocks";
import { HandpickedProductsSection } from "@/components/sections/home/HandpickedProductsSection";
import { HeroToProductShowcase } from "@/components/sections/home/HeroToProductShowcase";
import { HomeCampaignBanners } from "@/components/sections/home/HomeCampaignBanners";
import { MountainStorySection } from "@/components/sections/home/MountainStorySection";
import { NewArrivalsSection } from "@/components/sections/home/NewArrivalsSection";
import { PahadiFavouritesSection } from "@/components/sections/home/PahadiFavouritesSection";
import { PromoBanner } from "@/components/sections/home/PromoBanner";
import { useStorefront } from "@/components/store/StorefrontProvider";
import { PopMarquee } from "@/components/ui/PopArt";
import { BRAND } from "@/lib/constants";
import type { StoreSection } from "@/lib/storefront";

const DEFAULT_SECTIONS: StoreSection[] = [
  { key: "hero", label: "Hero banner", title: null, description: null, sort_order: 1, is_visible: true },
  { key: "marquee", label: "Benefits marquee", title: null, description: null, sort_order: 2, is_visible: true },
  { key: "categories", label: "Featured categories", title: null, description: null, sort_order: 3, is_visible: true },
  { key: "story", label: "Mountain story", title: null, description: null, sort_order: 4, is_visible: true },
  { key: "favourites", label: "Pahadi favourites", title: null, description: null, sort_order: 5, is_visible: true },
  { key: "campaign", label: "Campaign banners", title: null, description: null, sort_order: 6, is_visible: true },
  { key: "handpicked", label: "Featured products", title: null, description: null, sort_order: 7, is_visible: true },
  { key: "bestsellers", label: "Best sellers", title: null, description: null, sort_order: 8, is_visible: true },
  { key: "new_arrivals", label: "New arrivals", title: null, description: null, sort_order: 9, is_visible: true },
  { key: "brand_story", label: "Brand story", title: null, description: null, sort_order: 10, is_visible: true },
  { key: "promo", label: "Promotional section", title: null, description: null, sort_order: 11, is_visible: true },
];

function SectionView({ sectionKey }: { sectionKey: string }) {
  switch (sectionKey) {
    case "hero":
      return <HeroToProductShowcase />;
    case "marquee":
      return <PopMarquee />;
    case "categories":
      return <CategoriesSection />;
    case "story":
      return <MountainStorySection />;
    case "favourites":
      return <PahadiFavouritesSection />;
    case "campaign":
      return <HomeCampaignBanners />;
    case "handpicked":
      return <HandpickedProductsSection />;
    case "bestsellers":
      return <BestsellingSection />;
    case "new_arrivals":
      return <NewArrivalsSection />;
    case "brand_story":
      return <BrandStorySection />;
    case "promo":
      return <PromoBanner />;
    default:
      return null;
  }
}

export function HomePage() {
  const { loaded, sections, blocks } = useStorefront();
  const ordered = loaded && sections.length > 0
    ? [...sections].sort((a, b) => a.sort_order - b.sort_order)
    : DEFAULT_SECTIONS;

  return (
    <>
      <DocumentTitle title={`${BRAND.name} | ${BRAND.tagline}`} description={BRAND.description} />
      {ordered.map((section) => (
        section.is_visible ? <SectionView key={section.key} sectionKey={section.key} /> : null
      ))}
      <CustomBlocks blocks={blocks} />
    </>
  );
}
