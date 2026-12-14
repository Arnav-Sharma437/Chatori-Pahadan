import { DocumentTitle } from "@/components/DocumentTitle";
import { BestsellingSection } from "@/components/sections/home/BestsellingSection";
import { BrandStorySection } from "@/components/sections/home/BrandStorySection";
import { HandpickedProductsSection } from "@/components/sections/home/HandpickedProductsSection";
import { HeroToProductShowcase } from "@/components/sections/home/HeroToProductShowcase";
import { PromoBanner } from "@/components/sections/home/PromoBanner";
import { BRAND } from "@/lib/constants";

export function HomePage() {
  return (
    <>
      <DocumentTitle title={`${BRAND.name} | ${BRAND.tagline}`} description={BRAND.description} />
      <HeroToProductShowcase />
      <HandpickedProductsSection />
      <BestsellingSection />
      <BrandStorySection />
      <PromoBanner />
    </>
  );
}
