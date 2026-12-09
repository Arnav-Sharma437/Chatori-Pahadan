import type { Metadata } from "next";
import { ShopFoundation } from "@/components/shop/ShopFoundation";

export const metadata: Metadata = {
  title: "Shop",
  description: "Explore small-batch Himachali pickles, chutneys, and mountain spices.",
};

export default function ShopPage() {
  return <ShopFoundation />;
}
