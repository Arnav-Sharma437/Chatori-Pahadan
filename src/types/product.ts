export interface ProductVariant {
  weight: string;
  price: number;
  compareAtPrice?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  categorySlug: string;
  origin: string;
  heatLevel: 0 | 1 | 2 | 3;
  image: string;
  badge?: string;
  description: string;
  tastingNotes: string[];
  variants: ProductVariant[];
  isBestseller?: boolean;
  isSpecialCollection?: boolean;
}

export interface CategoryCardData {
  slug: string;
  title: string;
  subtitle: string;
  itemCount: string;
  image: string;
  accent: "chilli" | "mustard" | "forest";
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  weight: string;
  price: number;
  compareAtPrice?: number;
  quantity: number;
}
