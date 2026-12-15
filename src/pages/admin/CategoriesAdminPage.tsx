import { FormEvent, useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminApi";
import { slugify } from "@/utils/format";

interface CategoryRow {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  sort_order: number;
  is_active: boolean;
  is_featured?: boolean;
  products_count?: number;
}

const blank = {
  name: "",
  slug: "",
  description: "",
  image: "",
  sort_order: "0",
  is_active: true,
  is_featured: false,
};

export function CategoriesAdminPage() {
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState<number | null>(null);
  const [error, setError] = useState("");

  function load() {
    adminFetch<{ data: CategoryRow[] }>("/admin/categories")
      .then((body) => setCategories(body.data))
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load categories."));
  }

  useEffect(load, []);

  async function upload(file: File) {
    const data = new FormData();
    data.set("image", file);
    const result = await adminFetch<{ url: string }>("/admin/uploads", { method: "POST", body: data });
    setForm((current) => ({ ...current, image: result.url }));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    const payload = {
      name: form.name,
      slug: form.slug,
      description: form.description || null,
      image: form.image || null,
      sort_order: Number(form.sort_order),
      is_active: form.is_active,
      is_featured: form.is_featured,
    };
    try {
      if (editing) {
        await adminFetch(`/admin/categories/${editing}`, { method: "PUT", body: JSON.stringify(payload) });
      } else {
        await adminFetch("/admin/categories", { method: "POST", body: JSON.stringify(payload) });
      }
      setForm(blank);
      setEditing(null);
      load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the category.");
    }
  }

  async function remove(category: CategoryRow) {
    if (!window.confirm(`Delete ${category.name}?`)) return;
    try {
      await adminFetch(`/admin/categories/${category.id}`, { method: "DELETE" });
      load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not delete the category.");
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div className="space-y-4">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-chilli uppercase">Catalog</p>
        <h1 className="mt-1 font-display font-semibold">Categories</h1>
        {error ? <p className="text-sm text-chilli">{error}</p> : null}
        <ul className="divide-y divide-parchment rounded-2xl border border-parchment bg-white">
          {categories.map((category) => (
            <li key={category.id} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
              <div>
                <p className="font-semibold">{category.name}</p>
                <p className="text-ink-muted">
                  {category.is_active ? "Active" : "Inactive"}{category.is_featured ? " · Featured" : ""} · order {category.sort_order}
                  {category.products_count != null ? ` · ${category.products_count} products` : ""}
                </p>
              </div>
              <div>
                <button
                  type="button"
                  className="font-semibold"
                  onClick={() => {
                    setEditing(category.id);
                    setForm({
                      name: category.name,
                      slug: category.slug,
                      description: category.description ?? "",
                      image: category.image ?? "",
                      sort_order: String(category.sort_order),
                      is_active: category.is_active,
                      is_featured: Boolean(category.is_featured),
                    });
                  }}
                >
                  Edit
                </button>
                <button type="button" className="ml-3 text-chilli" onClick={() => remove(category)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-parchment bg-white p-4">
        <h2 className="font-display text-2xl font-semibold">{editing ? "Edit category" : "New category"}</h2>
        <label className="block text-sm font-medium">Name
          <input required value={form.name} onChange={(event) => setForm({
            ...form,
            name: event.target.value,
            slug: editing ? form.slug : slugify(event.target.value),
          })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">Slug
          <input required value={form.slug} onChange={(event) => setForm({ ...form, slug: slugify(event.target.value) })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">Description
          <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} rows={4} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">Display order
          <input type="number" min="0" value={form.sort_order} onChange={(event) => setForm({ ...form, sort_order: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={form.is_active} onChange={(event) => setForm({ ...form, is_active: event.target.checked })} />
          Active
        </label>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={form.is_featured} onChange={(event) => setForm({ ...form, is_featured: event.target.checked })} />
          Featured on the homepage
        </label>
        <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) upload(file).catch((caught) => setError(caught instanceof Error ? caught.message : "Upload failed."));
        }} />
        {form.image ? <img src={form.image} alt="" className="h-24 w-24 rounded-xl object-cover" /> : null}
        <button type="submit" className="w-full rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ivory">
          Save category
        </button>
      </form>
    </div>
  );
}
