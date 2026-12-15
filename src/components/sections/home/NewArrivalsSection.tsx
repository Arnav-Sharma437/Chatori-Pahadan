import { useEffect, useState } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import { useStorefront } from "@/components/store/StorefrontProvider";
import { Container } from "@/components/ui/Container";
import type { ShopProduct } from "@/data/shopCatalog";
import { fetchStoreProducts } from "@/lib/storeApi";
import type { Product } from "@/types/product";

function toCard(product: ShopProduct): Product {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    tagline: product.tagline,
    category: product.category,
    categorySlug: product.category_slug,
    origin: product.origin,
    heatLevel: product.heat_level,
    image: product.image_url,
    badge: product.badge,
    description: product.description,
    tastingNotes: product.tasting_notes,
    variants: product.variants,
  };
}

export function NewArrivalsSection() {
  const { sections } = useStorefront();
  const section = sections.find((item) => item.key === "new_arrivals");
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchStoreProducts("sort=newest").then((result) => {
      if (result.ok) setProducts(result.items.slice(0, 4).map(toCard));
    });
  }, []);

  return (
    <section className="bg-cream py-16">
      <Container className="space-y-8">
        <div className="space-y-2 text-center">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            {section?.title || "New arrivals"}
          </h2>
          {section?.description ? <p className="text-sm text-ink-muted">{section.description}</p> : null}
        </div>
        {products.length === 0 ? (
          <p className="text-center text-sm text-ink-muted">New products will appear here after they are published.</p>
        ) : (
          <div className="flex flex-wrap justify-center gap-6">
            {products.map((product, index) => (
              <div key={product.id} className="w-[19.5rem] max-w-full">
                <ProductCard product={product} colorIndex={index} />
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
