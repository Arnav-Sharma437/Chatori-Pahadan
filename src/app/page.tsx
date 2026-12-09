import { BestsellingSection } from "@/components/sections/home/BestsellingSection";
import { BrandStorySection } from "@/components/sections/home/BrandStorySection";
import { CategoriesSection } from "@/components/sections/home/CategoriesSection";
import { HeroToProductShowcase } from "@/components/sections/home/HeroToProductShowcase";
import { PromoBanner } from "@/components/sections/home/PromoBanner";
import { SpecialReservesToBox } from "@/components/sections/home/SpecialReservesToBox";

export default function HomePage() {
  return (
    <>
      <HeroToProductShowcase />
      <CategoriesSection />
      <BestsellingSection />
      <SpecialReservesToBox />
      <BrandStorySection />
      <PromoBanner />
    </>
  );
}
