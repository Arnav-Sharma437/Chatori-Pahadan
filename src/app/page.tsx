import { AcharJarJourney } from "@/components/sections/home/AcharJarJourney";
import { BestsellingSection } from "@/components/sections/home/BestsellingSection";
import { BrandStorySection } from "@/components/sections/home/BrandStorySection";
import { CategoriesSection } from "@/components/sections/home/CategoriesSection";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { PromoBanner } from "@/components/sections/home/PromoBanner";
import { SpecialCollectionSection } from "@/components/sections/home/SpecialCollectionSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AcharJarJourney />
      <CategoriesSection />
      <BestsellingSection />
      <SpecialCollectionSection />
      <BrandStorySection />
      <PromoBanner />
    </>
  );
}
