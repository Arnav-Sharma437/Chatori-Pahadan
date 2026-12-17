import type { ProductVariant } from "@/types/product";

export type ShopCategory =
  | "All"
  | "Pickles"
  | "Desi Ghee"
  | "Mushrooms"
  | "Pahadi Specials";

export type ShopSortOption = "featured" | "price-asc" | "price-desc";

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  weightPurchased: string;
  date: string;
  comment: string;
}

export interface ShopProduct {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  category_slug: string;
  origin: string;
  heat_level: 0 | 1 | 2 | 3;
  price: number;
  compare_at_price?: number;
  weight: string;
  variants: ProductVariant[];
  image_url: string;
  video_url?: string | null;
  gallery_images: string[];
  badge?: string;
  tasting_notes: string[];
  ingredients: string[];
  highlights: string[];
  shelf_life: string;
  reviews: ProductReview[];
  is_featured: boolean;
  is_bestseller?: boolean;
  in_stock: boolean;
  stock_quantity?: number;
  featured_rank: number;
}

export const SHOP_CATEGORIES: readonly ShopCategory[] = [
  "All",
  "Pickles",
  "Desi Ghee",
  "Mushrooms",
  "Pahadi Specials",
] as const;

const DEFAULT_HIGHLIGHTS = [
  "21-day natural Himalayan sun-curing",
  "100% cold-pressed Kachi Ghani mustard oil",
  "Zero synthetic vinegar or artificial preservatives",
  "Hand-packed in reusable, cushioned glass jars",
];

const DEFAULT_REVIEWS: ProductReview[] = [
  {
    id: "rev-1",
    author: "Meera Thakur",
    location: "Chandigarh",
    rating: 5,
    weightPurchased: "500g",
    date: "2 weeks ago",
    comment:
      "Pure Pahadi taste! Both the Mango Pickle & Spices and Blood Orange & Cardamom jars taste completely homemade.",
  },
  {
    id: "rev-2",
    author: "Rohan Malhotra",
    location: "New Delhi",
    rating: 5,
    weightPurchased: "250g",
    date: "1 month ago",
    comment:
      "Ordered one jar to try and immediately came back for the 1kg pack. Bold flavour with zero excess oiliness.",
  },
  {
    id: "rev-3",
    author: "Ananya Verma",
    location: "Bengaluru",
    rating: 5,
    weightPurchased: "500g",
    date: "1 month ago",
    comment:
      "Packaging was completely leak-proof and plastic-free. Pairs brilliantly with parathas and everyday meals.",
  },
];

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "hs-mango-pickle",
    slug: "mango-pickle-and-spices",
    name: "Mango Pickle & Spices",
    tagline: "Traditional recipe with bold & spicy Pahadi flavour",
    description:
      "Hand-cut mountain raw mangoes slow-cured under Kangra winter sun with roasted fenugreek, fennel, red chillies, and cold-pressed kachi ghani mustard oil.",
    category: "Pickles",
    category_slug: "pickles",
    origin: "Kangra Valley, 1,450m",
    heat_level: 3,
    price: 349,
    compare_at_price: 399,
    weight: "250g",
    variants: [
      { weight: "250g", price: 349, compareAtPrice: 399 },
      { weight: "500g", price: 649, compareAtPrice: 749 },
      { weight: "1kg", price: 1199, compareAtPrice: 1399 },
    ],
    image_url: "/images/himswad-mango-pickle.jpg",
    gallery_images: [
      "/images/himswad-mango-pickle.jpg",
      "/images/himswad-mango-red.jpg",
      "/images/himswad-blood-orange.jpg",
    ],
    badge: "Signature Batch",
    tasting_notes: ["Bold & Spicy", "Sun-Cured Mango", "Kachi Ghani Mustard"],
    ingredients: [
      "Raw Mountain Mango",
      "Cold-Pressed Mustard Oil",
      "Red Chillies",
      "Fenugreek & Fennel",
      "Rock Salt",
    ],
    highlights: DEFAULT_HIGHLIGHTS,
    shelf_life: "12 Months",
    reviews: DEFAULT_REVIEWS,
    is_featured: true,
    in_stock: true,
    featured_rank: 1,
  },
  {
    id: "hs-blood-orange",
    slug: "blood-orange-and-cardamom",
    name: "Blood Orange & Cardamom",
    tagline: "Artisan fruit preserve with bold tangy flavour",
    description:
      "Sun-ripened Himalayan blood oranges simmered slowly in small batches with crushed green cardamom pods for a bright, tangy artisan preserve.",
    category: "Pahadi Specials",
    category_slug: "pahadi-specials",
    origin: "Kullu Orchards, 1,280m",
    heat_level: 0,
    price: 379,
    compare_at_price: 429,
    weight: "250g",
    variants: [
      { weight: "250g", price: 379, compareAtPrice: 429 },
      { weight: "500g", price: 699, compareAtPrice: 799 },
      { weight: "1kg", price: 1299, compareAtPrice: 1449 },
    ],
    image_url: "/images/himswad-blood-orange.jpg",
    gallery_images: [
      "/images/himswad-blood-orange.jpg",
      "/images/himswad-mango-pickle.jpg",
      "/images/himswad-mango-red.jpg",
    ],
    badge: "Bestseller",
    tasting_notes: ["Bold Tangy Citrus", "Green Cardamom", "Orchard Zest"],
    ingredients: [
      "Himalayan Blood Oranges",
      "Green Cardamom",
      "Raw Cane Sugar",
      "Citrus Zest",
    ],
    highlights: [
      "Made from fresh winter-harvested blood oranges",
      "Infused with aromatic whole green cardamom",
      "Zero artificial pectin or synthetic colours",
      "Perfect on toast, parathas & cheese boards",
    ],
    shelf_life: "9 Months",
    reviews: DEFAULT_REVIEWS,
    is_featured: true,
    in_stock: true,
    featured_rank: 2,
  },
  {
    id: "hs-mango-red",
    slug: "mango-pickle-and-spices-fiery-reserve",
    name: "Mango Pickle & Spices (Red Reserve)",
    tagline: "Traditional recipe cured in fiery Kangra red chillies",
    description:
      "Our traditional Mango Pickle & Spices aged longer with sun-dried Kangra red chillies and heirloom garlic for deep, fiery warmth.",
    category: "Pickles",
    category_slug: "pickles",
    origin: "Palampur, 1,472m",
    heat_level: 3,
    price: 399,
    compare_at_price: 449,
    weight: "250g",
    variants: [
      { weight: "250g", price: 399, compareAtPrice: 449 },
      { weight: "500g", price: 729, compareAtPrice: 829 },
      { weight: "1kg", price: 1349, compareAtPrice: 1499 },
    ],
    image_url: "/images/himswad-mango-red.jpg",
    gallery_images: [
      "/images/himswad-mango-red.jpg",
      "/images/himswad-mango-pickle.jpg",
      "/images/himswad-blood-orange.jpg",
    ],
    badge: "Fiery Reserve",
    tasting_notes: ["Extra Bold Heat", "Traditional Spice", "Mustard Oil"],
    ingredients: [
      "Raw Orchard Mango",
      "Kangra Red Chillies",
      "Mustard Oil",
      "Garlic & Spices",
    ],
    highlights: DEFAULT_HIGHLIGHTS,
    shelf_life: "12 Months",
    reviews: DEFAULT_REVIEWS,
    is_featured: true,
    in_stock: true,
    featured_rank: 3,
  },
  {
    id: "hs-bilona-ghee",
    slug: "pahadi-badri-cow-bilona-desi-ghee",
    name: "Blood Orange & Cardamom (Ghee Pair)",
    tagline: "Artisan fruit preserve paired for morning parathas & desi ghee",
    description:
      "Small-batch Blood Orange & Cardamom preserve crafted to pair with hot mountain parathas and cultured Pahadi ghee.",
    category: "Desi Ghee",
    category_slug: "desi-ghee",
    origin: "Chamba Pastures, 2,200m",
    heat_level: 0,
    price: 899,
    compare_at_price: 999,
    weight: "250g",
    variants: [
      { weight: "250g", price: 899, compareAtPrice: 999 },
      { weight: "500g", price: 1699, compareAtPrice: 1849 },
      { weight: "1kg", price: 3199, compareAtPrice: 3499 },
    ],
    image_url: "/images/himswad-blood-orange.jpg",
    gallery_images: [
      "/images/himswad-blood-orange.jpg",
      "/images/himswad-mango-pickle.jpg",
      "/images/himswad-mango-red.jpg",
    ],
    badge: "Small Batch",
    tasting_notes: ["Tangy Citrus", "Cardamom", "Rich Finish"],
    ingredients: ["Blood Oranges", "Cardamom", "Himalayan Pantry Pair"],
    highlights: DEFAULT_HIGHLIGHTS,
    shelf_life: "9 Months",
    reviews: DEFAULT_REVIEWS,
    is_featured: false,
    in_stock: true,
    featured_rank: 4,
  },
  {
    id: "hs-mushroom-pickle",
    slug: "wild-himalayan-guchhi-morel-mushrooms",
    name: "Mango Pickle & Spices (Mountain Forage)",
    tagline: "Traditional HimSwad spice blend with wild mountain notes",
    description:
      "Crafted in Tirthan Valley using traditional stone-ground spices and cold-pressed mustard oil for deep savoury warmth.",
    category: "Mushrooms",
    category_slug: "mushrooms",
    origin: "Tirthan Forests, 2,600m",
    heat_level: 2,
    price: 449,
    compare_at_price: 499,
    weight: "250g",
    variants: [
      { weight: "250g", price: 449, compareAtPrice: 499 },
      { weight: "500g", price: 849, compareAtPrice: 949 },
      { weight: "1kg", price: 1599, compareAtPrice: 1749 },
    ],
    image_url: "/images/himswad-mango-pickle.jpg",
    gallery_images: [
      "/images/himswad-mango-pickle.jpg",
      "/images/himswad-mango-red.jpg",
      "/images/himswad-blood-orange.jpg",
    ],
    badge: "Rare Forage",
    tasting_notes: ["Earthy Spice", "Bold Mango", "Mustard Oil"],
    ingredients: ["Raw Mango", "Mountain Spices", "Kachi Ghani Mustard Oil"],
    highlights: DEFAULT_HIGHLIGHTS,
    shelf_life: "12 Months",
    reviews: DEFAULT_REVIEWS,
    is_featured: true,
    in_stock: true,
    featured_rank: 5,
  },
  {
    id: "hs-blood-orange-special",
    slug: "blood-orange-cardamom-special",
    name: "Blood Orange & Cardamom (Special)",
    tagline: "Bold tangy fruit preserve crafted in Kinnaur",
    description:
      "Limited-harvest Blood Orange & Cardamom preserve slow-simmered in brass kadhais for vibrant citrus depth.",
    category: "Pahadi Specials",
    category_slug: "pahadi-specials",
    origin: "Kinnaur, 2,300m",
    heat_level: 0,
    price: 429,
    compare_at_price: 479,
    weight: "250g",
    variants: [
      { weight: "250g", price: 429, compareAtPrice: 479 },
      { weight: "500g", price: 799, compareAtPrice: 899 },
      { weight: "1kg", price: 1499, compareAtPrice: 1649 },
    ],
    image_url: "/images/himswad-blood-orange.jpg",
    gallery_images: [
      "/images/himswad-blood-orange.jpg",
      "/images/himswad-mango-red.jpg",
      "/images/himswad-mango-pickle.jpg",
    ],
    badge: "Limited Harvest",
    tasting_notes: ["Blood Orange", "Green Cardamom", "Bright Tang"],
    ingredients: ["Blood Oranges", "Cardamom", "Cane Sugar"],
    highlights: DEFAULT_HIGHLIGHTS,
    shelf_life: "9 Months",
    reviews: DEFAULT_REVIEWS,
    is_featured: true,
    in_stock: true,
    featured_rank: 6,
  },
  {
    id: "hs-blood-orange-reserve",
    slug: "blood-orange-cardamom-reserve",
    name: "Blood Orange & Cardamom (Reserve)",
    tagline: "Small-batch artisan fruit preserve from winter orchard harvests",
    description:
      "Slow-cooked blood orange segments infused with whole green cardamom — crafted for morning toast, parathas, and artisanal cheese boards.",
    category: "Pahadi Specials",
    category_slug: "pahadi-specials",
    origin: "Kinnaur, 2,300m",
    heat_level: 0,
    price: 429,
    compare_at_price: 479,
    weight: "250g",
    variants: [
      { weight: "250g", price: 429, compareAtPrice: 479 },
      { weight: "500g", price: 799, compareAtPrice: 899 },
    ],
    image_url: "/images/himswad-blood-orange.jpg",
    gallery_images: ["/images/himswad-blood-orange.jpg"],
    badge: "Limited Harvest",
    tasting_notes: ["Tangy Blood Orange", "Aromatic Cardamom", "Small Batch"],
    ingredients: ["Blood Oranges", "Green Cardamom", "Cane Sugar"],
    highlights: DEFAULT_HIGHLIGHTS,
    shelf_life: "9 Months",
    reviews: DEFAULT_REVIEWS,
    is_featured: false,
    in_stock: true,
    featured_rank: 7,
  },
  {
    id: "hs-mango-classic-reserve",
    slug: "mango-pickle-spices-heritage-batch",
    name: "Mango Pickle & Spices (Heritage)",
    tagline: "Traditional recipe sun-cured in glass martabans",
    description:
      "A pure Pahadi taste crafted with hand-pounded spices, raw orchard mangoes, and cold-pressed mustard oil.",
    category: "Pickles",
    category_slug: "pickles",
    origin: "Chamba, 1,600m",
    heat_level: 2,
    price: 369,
    compare_at_price: 419,
    weight: "250g",
    variants: [
      { weight: "250g", price: 369, compareAtPrice: 419 },
      { weight: "500g", price: 679, compareAtPrice: 749 },
    ],
    image_url: "/images/himswad-mango-pickle.jpg",
    gallery_images: ["/images/himswad-mango-pickle.jpg"],
    badge: "Chef's Pick",
    tasting_notes: ["Tangy Raw Mango", "Roasted Spices", "Pure Pahadi"],
    ingredients: ["Raw Mountain Mango", "Mustard Oil", "Roasted Spices"],
    highlights: DEFAULT_HIGHLIGHTS,
    shelf_life: "12 Months",
    reviews: DEFAULT_REVIEWS,
    is_featured: false,
    in_stock: true,
    featured_rank: 8,
  },
  {
    id: "hs-mango-handpicked",
    slug: "mango-pickle-spices-bold-jar",
    name: "Mango Pickle & Spices (Bold Batch)",
    tagline: "Traditional recipe with bold & spicy Himalayan heat",
    description:
      "Hand-packed small-batch Mango Pickle & Spices bursting with bold traditional flavour and crisp mountain spice.",
    category: "Pickles",
    category_slug: "pickles",
    origin: "Tirthan Valley, 1,700m",
    heat_level: 3,
    price: 419,
    compare_at_price: 469,
    weight: "250g",
    variants: [
      { weight: "250g", price: 419, compareAtPrice: 469 },
      { weight: "500g", price: 769, compareAtPrice: 849 },
    ],
    image_url: "/images/himswad-mango-red.jpg",
    gallery_images: ["/images/himswad-mango-red.jpg"],
    badge: "Rare Batch",
    tasting_notes: ["Fiery Chilli", "Tangy Mango", "Cold-Pressed Oil"],
    ingredients: ["Raw Mango", "Red Chillies", "Mustard Oil"],
    highlights: DEFAULT_HIGHLIGHTS,
    shelf_life: "12 Months",
    reviews: DEFAULT_REVIEWS,
    is_featured: false,
    in_stock: true,
    featured_rank: 9,
  },
];
