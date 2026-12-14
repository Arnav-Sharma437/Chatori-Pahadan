import { DocumentTitle } from "@/components/DocumentTitle";
import { CategoriesPageView } from "@/components/categories/CategoriesPageView";

export function CategoriesPage() {
  return (
    <>
      <DocumentTitle
        title="Categories"
        description="Explore Chatori Pahadan collections: Pahadi Achar, Desi Ghee, Mustard Mushroom, and Pahadi Specials."
      />
      <CategoriesPageView />
    </>
  );
}
