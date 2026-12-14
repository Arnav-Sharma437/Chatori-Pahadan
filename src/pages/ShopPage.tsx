import { DocumentTitle } from "@/components/DocumentTitle";
import { ShopCatalogView } from "@/components/shop/ShopCatalogView";

export function ShopPage() {
  return (
    <>
      <DocumentTitle
        title="Shop"
        description="Shop small-batch Himachali pickles, Bilona A2 desi ghee, wild Guchhi mushrooms, and Pahadi specials."
      />
      <ShopCatalogView />
    </>
  );
}
