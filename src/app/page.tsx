import { BestsellingSection } from "@/components/sections/home/BestsellingSection";
import { BoxPackingSection } from "@/components/sections/home/BoxPackingSection";
import { BrandStorySection } from "@/components/sections/home/BrandStorySection";
import { CategoriesSection } from "@/components/sections/home/CategoriesSection";
import { HeroToProductShowcase } from "@/components/sections/home/HeroToProductShowcase";
import { PromoBanner } from "@/components/sections/home/PromoBanner";
import { SpecialCollectionSection } from "@/components/sections/home/SpecialCollectionSection";

export default function HomePage() {
  return (
    <>
      <HeroToProductShowcase />
      <CategoriesSection />
      <BestsellingSection />
      <SpecialCollectionSection />
      <BoxPackingSection />
      <BrandStorySection />
      <PromoBanner />
    </>
  );
}
