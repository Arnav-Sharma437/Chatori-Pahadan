import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalogView } from "@/components/shop/ShopCatalogView";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Shop small-batch Himachali pickles, Bilona A2 desi ghee, wild Guchhi mushrooms, and Pahadi specials.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-ivory py-20 text-center text-sm text-ink-muted">
          Loading pantry collection...
        </div>
      }
    >
      <ShopCatalogView />
    </Suspense>
  );
}
