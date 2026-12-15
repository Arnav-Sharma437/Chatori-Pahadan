import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { DocumentTitle } from "@/components/DocumentTitle";
import { ProductDetailView } from "@/components/shop/ProductDetailView";
import type { ShopProduct } from "@/data/shopCatalog";
import { fetchStoreProduct, fetchStoreProducts } from "@/lib/storeApi";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function ProductPage() {
  const { slug } = useParams();
  return <ProductRoute key={slug} slug={slug ?? ""} />;
}

function ProductRoute({ slug }: { slug: string }) {
  const [product, setProduct] = useState<ShopProduct | null>(null);
  const [related, setRelated] = useState<ShopProduct[]>([]);
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    let cancelled = false;

    Promise.all([fetchStoreProduct(slug), fetchStoreProducts()]).then(([live, catalog]) => {
      if (cancelled) return;
      setProduct(live);
      if (catalog.ok) {
        setRelated(catalog.items.filter((item) => item.slug !== slug).slice(0, 6));
      }
      setResolved(true);
    });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (!resolved) {
    return <main className="grid min-h-[40vh] place-items-center text-ink-muted">Loading product…</main>;
  }

  if (!product) return <NotFoundPage title="Product Not Found" />;

  return (
    <>
      <DocumentTitle title={product.name} description={product.tagline} />
      <ProductDetailView product={product} relatedProducts={related} />
    </>
  );
}
