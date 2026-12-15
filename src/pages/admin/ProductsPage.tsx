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
  category: { name: string; slug: string } | null;
}

interface PageMeta {
  current_page: number;
  last_page: number;
  total: number;
}

export function ProductsPage() {
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [meta, setMeta] = useState<PageMeta>({ current_page: 1, last_page: 1, total: 0 });
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [reload, setReload] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const params = new URLSearchParams({ page: String(page), per_page: "12", sort });
    if (query.trim()) params.set("q", query.trim());
    if (status) params.set("status", status);
    adminFetch<{ data: ProductRow[]; meta: PageMeta }>(`/admin/products?${params.toString()}`)
      .then((body) => {
        setProducts(body.data);
        setMeta(body.meta);
      })
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load products."));
  }, [query, status, sort, page, reload]);

  async function remove(product: ProductRow) {
    if (!window.confirm(`Delete ${product.name}?`)) return;
    await adminFetch(`/admin/products/${product.id}`, { method: "DELETE" });
    setProducts((current) => current.filter((item) => item.id !== product.id));
    setNotice("Product deleted.");
    setReload((current) => current + 1);
  }

  async function duplicate(product: ProductRow) {
    setError("");
    try {
      const body = await adminFetch<{ data: ProductRow }>(`/admin/products/${product.id}/duplicate`, { method: "POST" });
      setNotice(`Created ${body.data.name} with SKU ${body.data.sku ?? "a new SKU"}.`);
      setPage(1);
      setSort("newest");
      setReload((current) => current + 1);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not duplicate that product.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-chilli uppercase">Catalog</p>
          <h1 className="mt-1 font-display font-semibold">Products</h1>
          <p className="mt-1 text-sm text-ink-muted">{meta.total} in the database. Active products with an active category appear on the storefront.</p>
        </div>
        <Link to="/admin/products/new" className="rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-ivory">
          Add product
        </Link>
      </div>
      {notice ? <p className="text-sm text-forest">{notice}</p> : null}
      {error ? <p className="text-sm text-chilli">{error}</p> : null}
      <div className="grid gap-3 sm:grid-cols-3">
        <input
          value={query}
          onChange={(event) => {
            setPage(1);
            setQuery(event.target.value);
          }}
          placeholder="Search name, SKU, or slug"
          className="rounded-xl border border-parchment px-3 py-2 text-sm"
        />
        <select value={status} onChange={(event) => { setPage(1); setStatus(event.target.value); }} className="rounded-xl border border-parchment px-3 py-2 text-sm">
          <option value="">All statuses</option>
          <option value="active">Active</option>
          <option value="draft">Draft</option>
        </select>
        <select value={sort} onChange={(event) => { setPage(1); setSort(event.target.value); }} className="rounded-xl border border-parchment px-3 py-2 text-sm">
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="name">Name</option>
          <option value="stock">Stock</option>
        </select>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-parchment bg-white">
        <table className="min-w-full text-left text-sm">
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
              <tr key={product.id} className="border-b border-parchment last:border-0">
                <td className="px-4 py-3">
                  <p className="font-semibold">{product.name}</p>
                  <p className="text-ink-muted">{product.category?.name ?? "No category"}{product.is_featured ? " · Featured" : ""}</p>
                </td>
                <td className="px-4 py-3">{product.sku ?? "—"}</td>
                <td className="px-4 py-3">{product.price == null ? "—" : formatINR(product.price)}</td>
                <td className="px-4 py-3">{product.stock_quantity}</td>
                <td className="px-4 py-3 capitalize">{product.status}</td>
                <td className="px-4 py-3 text-right">
                  <Link to={`/admin/products/${product.id}`} className="font-semibold">Edit</Link>
                  <button type="button" className="ml-3 font-semibold" onClick={() => duplicate(product)}>Duplicate</button>
                  <button type="button" className="ml-3 text-chilli" onClick={() => remove(product)}>Delete</button>
                </td>
              </tr>
            ))}
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-ink-muted">No products match this view.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between text-sm">
        <p className="text-ink-muted">Page {meta.current_page} of {meta.last_page}</p>
        <div className="flex gap-2">
          <button type="button" disabled={page <= 1} className="rounded-full border border-parchment px-3 py-1 disabled:opacity-40" onClick={() => setPage((current) => Math.max(1, current - 1))}>Previous</button>
          <button type="button" disabled={page >= meta.last_page} className="rounded-full border border-parchment px-3 py-1 disabled:opacity-40" onClick={() => setPage((current) => current + 1)}>Next</button>
        </div>
      </div>
    </div>
  );
}
