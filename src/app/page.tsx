import { BestsellingSection } from "@/components/sections/home/BestsellingSection";
import { BrandStorySection } from "@/components/sections/home/BrandStorySection";
import { HandpickedProductsSection } from "@/components/sections/home/HandpickedProductsSection";
import { HeroToProductShowcase } from "@/components/sections/home/HeroToProductShowcase";
import { PromoBanner } from "@/components/sections/home/PromoBanner";

export default function HomePage() {
  return (
    <>
      <HeroToProductShowcase />
      <HandpickedProductsSection />
      <BestsellingSection />
      <BrandStorySection />
      <PromoBanner />
    </>
  );
}
