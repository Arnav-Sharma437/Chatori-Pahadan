export interface NavItem {
  label: string;
  href: string;
}

export const BRAND = {
  name: "HimSwad",
  tagline: "Wild & Pure. Honest Taste.",
  email: "connect@himswad.in",
  description:
    "Small-batch Himachali pickles, mountain chutneys, stone-ground spices, and artisanal pantry staples crafted in the Himalayas.",
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#our-story" },
  { label: "Shop", href: "/shop" },
  { label: "Super Save Offers", href: "/shop" },
  { label: "Best Seller Combo", href: "/#combo-box" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const FEATURED_CATEGORIES = [
  {
    slug: "pahadi-achaar",
    title: "Pahadi Achaar",
    subtitle: "Sun-cured mountain pickles in cold-pressed mustard oil",
  },
  {
    slug: "chutneys-relishes",
    title: "Chutneys & Relishes",
    subtitle: "Tangy apricot, plum, and wild herb preserves",
  },
  {
    slug: "mountain-spices",
    title: "Mountain Spices",
    subtitle: "Single-origin Himalayan chillies, Timur, and roasted blends",
  },
  {
    slug: "sweet-preserves",
    title: "Sweet Preserves",
    subtitle: "Wildflower honey, rhododendron, and orchard jams",
  },
] as const;
