import type { ShopProduct } from "@/data/shopCatalog";

const catalogApi = "/dev/himswad-api/api";

interface ApiProduct {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  origin: string;
  heat_level: number;
  image: string;
  video_url?: string | null;
  badge: string | null;
  shelf_life: string | null;
  tasting_notes: string[];
  ingredients: string[];
  highlights: string[];
  is_featured: boolean;
  is_bestseller: boolean;
  in_stock: boolean;
  stock_quantity: number;
  featured_rank: number;
  price: number | null;
  compare_at_price: number | null;
  weight: string | null;
  category: { name: string; slug: string } | null;
  variants: Array<{ weight: string; price: number; compare_at_price: number | null }>;
  gallery_images: string[];
}

export interface StoreCategory {
  id: number;
  name: string;
  slug: string;
  subtitle: string | null;
  description: string | null;
  image: string | null;
  products_count?: number;
}

function mapProduct(product: ApiProduct): ShopProduct {
  const heat = product.heat_level === 1 || product.heat_level === 2 || product.heat_level === 3
    ? product.heat_level
    : 0;

  return {
    id: String(product.id),
    slug: product.slug,
    name: product.name,
    tagline: product.tagline,
    description: product.description,
    category: product.category?.name ?? "",
    category_slug: product.category?.slug ?? "",
    origin: product.origin,
    heat_level: heat,
    price: product.price ?? 0,
    compare_at_price: product.compare_at_price ?? undefined,
    weight: product.weight ?? "",
    variants: product.variants.map((variant) => ({
      weight: variant.weight,
      price: variant.price,
      compareAtPrice: variant.compare_at_price ?? undefined,
    })),
    image_url: product.image,
    video_url: product.video_url || null,
    gallery_images: product.gallery_images.length > 0 ? product.gallery_images : [product.image],
    badge: product.badge ?? undefined,
    tasting_notes: product.tasting_notes ?? [],
    ingredients: product.ingredients ?? [],
    highlights: product.highlights ?? [],
    shelf_life: product.shelf_life ?? "",
    reviews: [],
    is_featured: product.is_featured,
    is_bestseller: product.is_bestseller,
    in_stock: product.in_stock,
    stock_quantity: product.stock_quantity,
    featured_rank: product.featured_rank,
  };
}

export interface CatalogResult<T> {
  ok: boolean;
  items: T[];
}

async function readJson<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${catalogApi}${path}`, {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function fetchStoreProducts(query = ""): Promise<CatalogResult<ShopProduct>> {
  const extra = query.replace(/^\?/, "");
  const body = await readJson<{ data: ApiProduct[] }>(`/products?per_page=100${extra ? `&${extra}` : ""}`);
  if (!body) return { ok: false, items: [] };
  return { ok: true, items: (body.data ?? []).map(mapProduct) };
}

export async function fetchStoreProduct(slug: string): Promise<ShopProduct | null> {
  const body = await readJson<{ data: ApiProduct }>(`/products/${encodeURIComponent(slug)}`);
  if (!body?.data) return null;
  return mapProduct(body.data);
}

export async function fetchStoreCategories(): Promise<CatalogResult<StoreCategory>> {
  const body = await readJson<{ data: StoreCategory[] }>("/categories");
  if (!body) return { ok: false, items: [] };
  return { ok: true, items: body.data ?? [] };
}
