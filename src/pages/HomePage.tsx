import { DocumentTitle } from "@/components/DocumentTitle";
import { BestsellingSection } from "@/components/sections/home/BestsellingSection";
import { BrandStorySection } from "@/components/sections/home/BrandStorySection";
import { HandpickedProductsSection } from "@/components/sections/home/HandpickedProductsSection";
import { HeroToProductShowcase } from "@/components/sections/home/HeroToProductShowcase";
import { PromoBanner } from "@/components/sections/home/PromoBanner";
import { BRAND } from "@/lib/constants";
import { useSectionVisible } from "@/components/store/StorefrontProvider";

export function HomePage() {
  const handpicked = useSectionVisible("handpicked");
  const bestsellers = useSectionVisible("bestsellers");
  const story = useSectionVisible("brand_story");
  const promo = useSectionVisible("promo");

  return (
    <>
      <DocumentTitle title={`${BRAND.name} | ${BRAND.tagline}`} description={BRAND.description} />
      <HeroToProductShowcase />
      {handpicked ? <HandpickedProductsSection /> : null}
      {bestsellers ? <BestsellingSection /> : null}
      {story ? <BrandStorySection /> : null}
      {promo ? <PromoBanner /> : null}
    </>
  );
}
