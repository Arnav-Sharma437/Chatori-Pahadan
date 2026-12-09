import type { Metadata } from "next";
import { CategoriesPageView } from "@/components/categories/CategoriesPageView";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "Explore Chatori Pahadan collections: Pahadi Achar, Desi Ghee, Mustard Mushroom, and Pahadi Specials.",
};

export default function CategoriesPage() {
  return <CategoriesPageView />;
}
