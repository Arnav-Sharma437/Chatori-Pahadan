import { useParams } from "react-router-dom";
import { DocumentTitle } from "@/components/DocumentTitle";
import { ProductDetailView } from "@/components/shop/ProductDetailView";
import { SHOP_PRODUCTS } from "@/data/shopCatalog";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function ProductPage() {
  const { slug } = useParams();
  const product = SHOP_PRODUCTS.find((item) => item.slug === slug);

  if (!product) {
    return <NotFoundPage title="Product Not Found" />;
  }

  const relatedProducts = SHOP_PRODUCTS.filter((item) => item.id !== product.id).slice(0, 6);

  return (
    <>
      <DocumentTitle title={product.name} description={product.tagline} />
      <ProductDetailView product={product} relatedProducts={relatedProducts} />
    </>
  );
}
