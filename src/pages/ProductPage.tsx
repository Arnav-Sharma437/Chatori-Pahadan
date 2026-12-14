import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { DocumentTitle } from "@/components/DocumentTitle";
import { ProductDetailView } from "@/components/shop/ProductDetailView";
import { SHOP_PRODUCTS, type ShopProduct } from "@/data/shopCatalog";
import { fetchStoreProduct, fetchStoreProducts } from "@/lib/storeApi";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function ProductPage() {
  const { slug } = useParams();
  return <ProductRoute key={slug} slug={slug ?? ""} />;
}

function ProductRoute({ slug }: { slug: string }) {
  const fallback = SHOP_PRODUCTS.find((item) => item.slug === slug) ?? null;
  const [product, setProduct] = useState<ShopProduct | null>(fallback);
  const [related, setRelated] = useState<ShopProduct[]>(
    SHOP_PRODUCTS.filter((item) => item.slug !== slug).slice(0, 6),
  );
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    let cancelled = false;

    Promise.all([fetchStoreProduct(slug), fetchStoreProducts()]).then(([live, catalog]) => {
      if (cancelled) return;
      if (live) setProduct(live);
      if (catalog) {
        setRelated(catalog.filter((item) => item.slug !== slug).slice(0, 6));
      }
      setResolved(true);
    });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (!product && !resolved) {
    return <main className="grid min-h-[40vh] place-items-center text-ink-muted">Loading product…</main>;
  }

  if (!product) {
    return <NotFoundPage title="Product Not Found" />;
  }

  return (
    <>
      <DocumentTitle title={product.name} description={product.tagline} />
      <ProductDetailView product={product} relatedProducts={related} />
    </>
  );
}
