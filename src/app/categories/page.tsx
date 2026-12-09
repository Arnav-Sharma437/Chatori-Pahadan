import type { Metadata } from "next";
import { CategoriesFoundation } from "@/components/categories/CategoriesFoundation";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse Chatori Pahadan collections across pickles, chutneys, spices, and preserves.",
};

export default function CategoriesPage() {
  return <CategoriesFoundation />;
}
