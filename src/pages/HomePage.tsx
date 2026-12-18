import { DocumentTitle } from "@/components/DocumentTitle";
import { CustomBlocks } from "@/components/sections/home/CustomBlocks";
import { HandpickedProductsSection } from "@/components/sections/home/HandpickedProductsSection";
import { JarJourneySection } from "@/components/sections/home/JarJourneySection";
import { HeroToProductShowcase } from "@/components/sections/home/HeroToProductShowcase";
import { HomeCampaignBanners } from "@/components/sections/home/HomeCampaignBanners";
import { PahadiFavouritesSection } from "@/components/sections/home/PahadiFavouritesSection";
import { ValleyJarsSection } from "@/components/sections/home/ValleyJarsSection";
import { useStorefront } from "@/components/store/StorefrontProvider";
import { PopMarquee } from "@/components/ui/PopArt";
import { BRAND } from "@/lib/constants";
import type { StoreSection } from "@/lib/storefront";

const DEFAULT_SECTIONS: StoreSection[] = [
  { key: "hero", label: "Hero banner", title: null, description: null, sort_order: 1, is_visible: true },
  { key: "marquee", label: "Benefits marquee", title: null, description: null, sort_order: 2, is_visible: true },
  { key: "spotlight", label: "Three jars", title: null, description: null, sort_order: 3, is_visible: true },
  { key: "favourites", label: "Pahadi favourites", title: null, description: null, sort_order: 5, is_visible: true },
  { key: "journey", label: "Jar journey", title: null, description: null, sort_order: 6, is_visible: true },
  { key: "campaign", label: "Campaign banners", title: null, description: null, sort_order: 7, is_visible: true },
  { key: "handpicked", label: "Featured products", title: null, description: null, sort_order: 8, is_visible: true },
];

function SectionView({ sectionKey }: { sectionKey: string }) {
  switch (sectionKey) {
    case "hero":
      return <HeroToProductShowcase />;
    case "marquee":
      return <PopMarquee />;
    case "spotlight":
      return <ValleyJarsSection />;
    case "favourites":
      return <PahadiFavouritesSection />;
    case "journey":
      return <JarJourneySection />;
    case "campaign":
      return <HomeCampaignBanners />;
    case "handpicked":
      return <HandpickedProductsSection />;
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
