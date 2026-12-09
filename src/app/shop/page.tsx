import type { Metadata } from "next";
import { ShopCatalogView } from "@/components/shop/ShopCatalogView";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Shop small-batch Himachali pickles, Bilona A2 desi ghee, wild Guchhi mushrooms, and Pahadi specials.",
};

export default function ShopPage() {
  return <ShopCatalogView />;
}
