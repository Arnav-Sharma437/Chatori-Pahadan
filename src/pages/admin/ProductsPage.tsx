import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminFetch } from "@/lib/adminApi";
import { formatINR } from "@/utils/format";

interface ProductRow {
  id: number;
  name: string;
  slug: string;
  sku: string | null;
  status: string;
  stock_quantity: number;
  price: number | null;
  is_featured: boolean;
  category: { name: string } | null;
}

export function ProductsPage() {
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    adminFetch<{ data: ProductRow[] }>("/admin/products?per_page=100")
      .then((body) => setProducts(body.data))
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load products."));
  }, []);

  async function remove(product: ProductRow) {
    if (!window.confirm(`Delete ${product.name}?`)) return;
    await adminFetch(`/admin/products/${product.id}`, { method: "DELETE" });
    setProducts((current) => current.filter((item) => item.id !== product.id));
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-4xl font-semibold">Products</h1>
        <Link to="/admin/products/new" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ivory">
          Add product
        </Link>
      </div>
      {error ? <p className="text-chilli">{error}</p> : null}
      <div className="overflow-x-auto rounded-2xl border border-parchment bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-parchment text-xs tracking-wide text-ink-muted uppercase">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-parchment/70">
                <td className="px-4 py-3">
                  <p className="font-semibold">{product.name}</p>
                  <p className="text-ink-muted">{product.category?.name}{product.is_featured ? " · Featured" : ""}</p>
                </td>
                <td className="px-4 py-3">{product.sku || "—"}</td>
                <td className="px-4 py-3">{product.price == null ? "—" : formatINR(product.price)}</td>
                <td className="px-4 py-3">{product.stock_quantity}</td>
                <td className="px-4 py-3 capitalize">{product.status}</td>
                <td className="px-4 py-3 text-right">
                  <Link to={`/admin/products/${product.id}`} className="font-semibold">Edit</Link>
                  <button type="button" onClick={() => remove(product)} className="ml-3 text-chilli">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
