import type { ProductVariant } from "@/types/product";

export type ShopCategory =
  | "All"
  | "Pickles"
  | "Desi Ghee"
  | "Mushrooms"
  | "Pahadi Specials";

export type ShopSortOption = "featured" | "price-asc" | "price-desc";

/**
 * Supabase-ready product record structure.
 * Snake-case / relational fields map cleanly to a future `products` table.
 */
export interface ShopProduct {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: Exclude<ShopCategory, "All">;
  category_slug: string;
  origin: string;
  heat_level: 0 | 1 | 2 | 3;
  price: number;
  compare_at_price?: number;
  weight: string;
  variants: ProductVariant[];
  image_url: string;
  badge?: string;
  tasting_notes: string[];
  ingredients: string[];
  shelf_life: string;
  is_featured: boolean;
  in_stock: boolean;
  featured_rank: number;
}

export const SHOP_CATEGORIES: readonly ShopCategory[] = [
  "All",
  "Pickles",
  "Desi Ghee",
  "Mushrooms",
  "Pahadi Specials",
] as const;

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "cp-kangra-mirch",
    slug: "kangra-lal-mirch-lahsun-achaar",
    name: "Kangra Lal Mirch & Lahsun Achaar",
    tagline: "21-day sun-cured Himachali red chilli & whole garlic pickle",
    description:
      "Hand-stuffed mountain red chillies slow-cured under Kangra winter sun with heirloom pahadi garlic, roasted fenugreek, and cold-pressed kachi ghani mustard oil.",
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
    ],
    image_url: "/images/achaar-jar-hero.jpg",
    badge: "Signature Batch",
    tasting_notes: ["Smoky Red Chilli", "Roasted Garlic", "Kachi Ghani Mustard"],
    ingredients: [
      "Kangra Red Chillies",
      "Pahadi Garlic",
      "Cold-Pressed Mustard Oil",
      "Fenugreek",
      "Rock Salt",
    ],
    shelf_life: "12 Months",
    is_featured: true,
    in_stock: true,
    featured_rank: 1,
  },
  {
    id: "cp-bilona-ghee",
    slug: "pahadi-badri-cow-bilona-desi-ghee",
    name: "Pahadi Badri Cow Bilona Desi Ghee",
    tagline: "Slow-churned A2 cultured ghee from free-grazing mountain cows",
    description:
      "Hand-churned using traditional wooden bilona from whole curd of Himalayan Badri cows grazing on wild alpine herbs in high-altitude pastures.",
    category: "Desi Ghee",
    category_slug: "desi-ghee",
    origin: "Chamba Pastures, 2,200m",
    heat_level: 0,
    price: 899,
    compare_at_price: 999,
    weight: "250ml",
    variants: [
      { weight: "250ml", price: 899, compareAtPrice: 999 },
      { weight: "500ml", price: 1699, compareAtPrice: 1849 },
    ],
    image_url: "/images/chutney-preserves.jpg",
    badge: "A2 Bilona",
    tasting_notes: ["Nutty Aroma", "Velvety Granular", "Golden Finish"],
    ingredients: ["100% A2 Badri Cow Cultured Butterfat"],
    shelf_life: "9 Months",
    is_featured: true,
    in_stock: true,
    featured_rank: 2,
  },
  {
    id: "cp-wild-guchhi",
    slug: "wild-himalayan-guchhi-morel-mushrooms",
    name: "Wild Himalayan Guchhi (Morels)",
    tagline: "Rare spring-foraged honeycomb morel mushrooms, shade-dried",
    description:
      "Hand-foraged from cedar and oak forest floors after spring snowmelt in Chamba and Kullu. Deeply earthy, nutty, and prized for celebratory pulao and gravies.",
    category: "Mushrooms",
    category_slug: "mushrooms",
    origin: "Tirthan & Chamba Forests, 2,600m",
    heat_level: 0,
    price: 1299,
    compare_at_price: 1450,
    weight: "50g",
    variants: [
      { weight: "50g", price: 1299, compareAtPrice: 1450 },
      { weight: "100g", price: 2450, compareAtPrice: 2700 },
    ],
    image_url: "/images/hero-himalayan-pantry.jpg",
    badge: "Rare Forage",
    tasting_notes: ["Woodland Earth", "Toasted Hazelnut", "Umami Rich"],
    ingredients: ["100% Wild Shade-Dried Morchella Esculenta"],
    shelf_life: "18 Months",
    is_featured: true,
    in_stock: true,
    featured_rank: 3,
  },
  {
    id: "cp-galgal-khatta",
    slug: "kullu-galgal-khatta-achaar",
    name: "Kullu Galgal Khatta Achaar",
    tagline: "Thick-skinned Himalayan hill lemon cured with jaggery & ajwain",
    description:
      "Wild-harvested Kullu galgal citrus quartered by hand and aged in glass martabans with unrefined cane jaggery, carom seeds, and warm mountain spices.",
    category: "Pickles",
    category_slug: "pickles",
    origin: "Kullu Orchards, 1,280m",
    heat_level: 1,
    price: 329,
    weight: "250g",
    variants: [
      { weight: "250g", price: 329 },
      { weight: "500g", price: 599 },
    ],
    image_url: "/images/hero-himalayan-pantry.jpg",
    badge: "Bestseller",
    tasting_notes: ["Zesty Hill Citrus", "Warm Jaggery", "Ajwain"],
    ingredients: [
      "Kullu Galgal",
      "Cane Jaggery",
      "Carom Seeds",
      "Black Salt",
      "Red Chilli",
    ],
    shelf_life: "12 Months",
    is_featured: true,
    in_stock: true,
    featured_rank: 4,
  },
  {
    id: "cp-khumani-chutney",
    slug: "kinnauri-khumani-chutney",
    name: "Kinnauri Khumani Chutney",
    tagline: "Sweet-tart wild Himalayan apricot preserve with ginger & pepper",
    description:
      "Sun-dried high-altitude Kinnauri apricots simmered slowly in small brass kadhais with crushed ginger, roasted cumin, and a gentle kick of black pepper.",
    category: "Pahadi Specials",
    category_slug: "pahadi-specials",
    origin: "Kinnaur, 2,300m",
    heat_level: 1,
    price: 379,
    weight: "220g",
    variants: [
      { weight: "220g", price: 379 },
      { weight: "440g", price: 699 },
    ],
    image_url: "/images/chutney-preserves.jpg",
    badge: "Bestseller",
    tasting_notes: ["Wild Apricot", "Crushed Ginger", "Toasted Cumin"],
    ingredients: [
      "Kinnauri Apricots",
      "Organic Cane Sugar",
      "Ginger",
      "Black Pepper",
      "Cumin",
    ],
    shelf_life: "9 Months",
    is_featured: true,
    in_stock: true,
    featured_rank: 5,
  },
  {
    id: "cp-lingri-achaar",
    slug: "kullu-lingri-fiddlehead-achaar",
    name: "Kullu Lingri (Fiddlehead Fern) Achaar",
    tagline: "Foraged monsoon fiddlehead ferns pickled in heirloom mustard oil",
    description:
      "A prized seasonal Himachali delicacy: tender wild fiddlehead ferns hand-foraged along mountain streams and cured with turmeric, mustard, and red chilli.",
    category: "Pickles",
    category_slug: "pickles",
    origin: "Tirthan Valley, 1,700m",
    heat_level: 2,
    price: 429,
    weight: "250g",
    variants: [
      { weight: "250g", price: 429 },
      { weight: "500g", price: 799 },
    ],
    image_url: "/images/achaar-jar-hero.jpg",
    badge: "Seasonal",
    tasting_notes: ["Earthy Fern", "Toasted Mustard", "Turmeric"],
    ingredients: [
      "Wild Lingri Ferns",
      "Mustard Oil",
      "Turmeric",
      "Rai",
      "Red Chilli",
    ],
    shelf_life: "10 Months",
    is_featured: false,
    in_stock: true,
    featured_rank: 6,
  },
  {
    id: "cp-spiti-a2-ghee",
    slug: "spiti-grass-fed-cultured-ghee",
    name: "Spiti High-Altitude Cultured Ghee",
    tagline: "Rich golden winter-churned ghee with herbal Himalayan notes",
    description:
      "Clarified slowly over low wood-fire from cultured mountain cream, yielding a deeply aromatic, nutrient-dense ghee ideal for dal, rotis, and khichdi.",
    category: "Desi Ghee",
    category_slug: "desi-ghee",
    origin: "Spiti & Lahaul, 3,200m",
    heat_level: 0,
    price: 1549,
    weight: "500ml",
    variants: [
      { weight: "500ml", price: 1549 },
      { weight: "1L", price: 2899 },
    ],
    image_url: "/images/chutney-preserves.jpg",
    badge: "Small Batch",
    tasting_notes: ["Caramelised Milk", "Alpine Herbs", "Silky Texture"],
    ingredients: ["100% Cultured Mountain Cow Ghee"],
    shelf_life: "9 Months",
    is_featured: false,
    in_stock: true,
    featured_rank: 7,
  },
  {
    id: "cp-kullu-shiitake",
    slug: "dried-kullu-oyster-shiitake-medley",
    name: "Dried Kullu Shiitake & Oyster Medley",
    tagline: "Oak-log cultivated mountain mushrooms, gently dehydrated",
    description:
      "Grown on fallen oak logs in cool Kullu mist and solar-dried to lock in savoury depth. Rehydrate in warm water for broths, momos, and stir-fries.",
    category: "Mushrooms",
    category_slug: "mushrooms",
    origin: "Naggar, Kullu, 1,800m",
    heat_level: 0,
    price: 449,
    weight: "100g",
    variants: [
      { weight: "100g", price: 449 },
      { weight: "200g", price: 849 },
    ],
    image_url: "/images/hero-himalayan-pantry.jpg",
    tasting_notes: ["Oak Smoke", "Velvety Umami", "Forest Floor"],
    ingredients: ["Sun-Dried Kullu Shiitake", "Dehydrated Mountain Oyster"],
    shelf_life: "12 Months",
    is_featured: false,
    in_stock: true,
    featured_rank: 8,
  },
  {
    id: "cp-buransh-honey",
    slug: "chamba-buransh-wild-honey",
    name: "Chamba Buransh & Forest Honey",
    tagline: "Raw spring wildflower honey infused with crimson rhododendron",
    description:
      "Unheated forest honey collected by local beekeepers during the brief March rhododendron bloom, layered with sun-steeped Buransh petals.",
    category: "Pahadi Specials",
    category_slug: "pahadi-specials",
    origin: "Chamba Forests, 2,100m",
    heat_level: 0,
    price: 549,
    weight: "250g",
    variants: [
      { weight: "250g", price: 549 },
      { weight: "500g", price: 999 },
    ],
    image_url: "/images/chutney-preserves.jpg",
    badge: "Limited Harvest",
    tasting_notes: ["Floral Nectar", "Crimson Buransh", "Crisp Finish"],
    ingredients: ["Raw Multiflora Himalayan Honey", "Dried Buransh Petals"],
    shelf_life: "24 Months",
    is_featured: true,
    in_stock: true,
    featured_rank: 9,
  },
  {
    id: "cp-timur-masala",
    slug: "pahadi-timur-chili-salt",
    name: "Pahadi Timur & Red Chilli Pisyu Noon",
    tagline: "Stone-ground Himalayan Szechuan peppercorn & herb finishing salt",
    description:
      "Traditional sil-batta ground Pahadi salt infused with wild citrusy Timur berries, roasted coriander, garlic greens, and sun-dried red chillies.",
    category: "Pahadi Specials",
    category_slug: "pahadi-specials",
    origin: "Chamba, 1,600m",
    heat_level: 2,
    price: 249,
    weight: "150g",
    variants: [
      { weight: "150g", price: 249 },
      { weight: "300g", price: 449 },
    ],
    image_url: "/images/hero-himalayan-pantry.jpg",
    tasting_notes: ["Tingly Timur", "Wild Coriander", "Rock Salt"],
    ingredients: ["Sendha Namak", "Wild Timur", "Coriander", "Red Chilli"],
    shelf_life: "12 Months",
    is_featured: false,
    in_stock: true,
    featured_rank: 10,
  },
  {
    id: "cp-chamba-nimbu",
    slug: "chamba-dhaam-nimbu-ginger-achaar",
    name: "Chamba Dhaam Nimbu & Ginger Achaar",
    tagline: "Zesty hill lime & young ginger juliennes in roasted spice oil",
    description:
      "Inspired by festive Chamba Dhaam feasts — thin-peel mountain limes cured with tender ginger, asafoetida, and coarsely pounded black mustard.",
    category: "Pickles",
    category_slug: "pickles",
    origin: "Chamba Town, 1,000m",
    heat_level: 2,
    price: 319,
    weight: "250g",
    variants: [
      { weight: "250g", price: 319 },
      { weight: "500g", price: 589 },
    ],
    image_url: "/images/achaar-jar-hero.jpg",
    tasting_notes: ["Tangy Lime", "Sharp Ginger", "Hing"],
    ingredients: ["Hill Lime", "Young Ginger", "Mustard Oil", "Hing", "Rai"],
    shelf_life: "12 Months",
    is_featured: false,
    in_stock: true,
    featured_rank: 11,
  },
  {
    id: "cp-plum-relish",
    slug: "shimla-plum-smoked-chilli-relish",
    name: "Shimla Plum & Smoked Chilli Relish",
    tagline: "Velvety orchard plums balanced with wood-smoked pahadi chillies",
    description:
      "Late-summer Kotgarh plums cooked down with caramelized shallots, apple cider vinegar, and wood-smoked red chillies — made for parathas and cheese boards.",
    category: "Pahadi Specials",
    category_slug: "pahadi-specials",
    origin: "Kotgarh, Shimla, 1,850m",
    heat_level: 2,
    price: 399,
    weight: "220g",
    variants: [
      { weight: "220g", price: 399 },
      { weight: "440g", price: 729 },
    ],
    image_url: "/images/hero-himalayan-pantry.jpg",
    badge: "Chef's Pick",
    tasting_notes: ["Tart Plum", "Wood Smoke", "Spiced Vinegar"],
    ingredients: [
      "Kotgarh Plums",
      "Smoked Red Chilli",
      "Apple Cider Vinegar",
      "Jaggery",
    ],
    shelf_life: "9 Months",
    is_featured: false,
    in_stock: true,
    featured_rank: 12,
  },
];
