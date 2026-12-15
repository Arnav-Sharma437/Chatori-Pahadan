import { FormEvent, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { adminFetch } from "@/lib/adminApi";
import { slugify } from "@/utils/format";

interface CategoryOption {
  id: number;
  name: string;
  slug: string;
}

interface VariantInput {
  weight: string;
  regular: string;
  sale: string;
}

const emptyVariant = (): VariantInput => ({ weight: "250g", regular: "", sale: "" });

export function ProductFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [sku, setSku] = useState("");
  const [stock, setStock] = useState("0");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("active");
  const [featured, setFeatured] = useState(false);
  const [bestseller, setBestseller] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [variants, setVariants] = useState<VariantInput[]>([emptyVariant()]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    adminFetch<{ data: CategoryOption[] }>("/admin/categories").then((body) => {
      setCategories(body.data);
      setCategory((current) => current || body.data[0]?.slug || "");
    });
  }, []);

  useEffect(() => {
    if (!id) return;
    adminFetch<{ data: {
      name: string;
      slug: string;
      description: string;
      sku: string | null;
      stock_quantity: number;
      status: string;
      is_featured: boolean;
      is_bestseller: boolean;
      category: { slug: string } | null;
      gallery_images: string[];
      variants: Array<{ weight: string; price: number; compare_at_price: number | null }>;
    } }>(`/admin/products/${id}`).then((body) => {
      const product = body.data;
      setName(product.name);
      setSlug(product.slug);
      setDescription(product.description);
      setSku(product.sku ?? "");
      setStock(String(product.stock_quantity));
      setStatus(product.status);
      setFeatured(product.is_featured);
      setBestseller(product.is_bestseller);
      setCategory(product.category?.slug ?? "");
      setImages(product.gallery_images ?? []);
      setVariants(product.variants.map((variant) => ({
        weight: variant.weight,
        regular: String(variant.compare_at_price ?? variant.price),
        sale: variant.compare_at_price ? String(variant.price) : "",
      })));
    });
  }, [id]);

  async function upload(file: File) {
    const form = new FormData();
    form.set("image", file);
    const result = await adminFetch<{ url: string }>("/admin/uploads", { method: "POST", body: form });
    setImages((current) => [...current, result.url]);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const payload = {
        category_slug: category,
        name,
        slug,
        sku: sku || null,
        description,
        image: images[0],
        gallery_images: images,
        stock_quantity: Number(stock),
        status,
        is_featured: featured,
        is_bestseller: bestseller,
        variants: variants.map((variant) => {
          const regular = Number(variant.regular);
          const sale = variant.sale === "" ? null : Number(variant.sale);
          return {
            weight: variant.weight,
            price: sale ?? regular,
            compare_at_price: sale == null ? null : regular,
          };
        }),
      };
      if (id) {
        await adminFetch(`/admin/products/${id}`, { method: "PUT", body: JSON.stringify(payload) });
      } else {
        await adminFetch("/admin/products", { method: "POST", body: JSON.stringify(payload) });
      }
      navigate("/admin/products");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the product.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl space-y-5">
      <div>
        <p className="text-[11px] font-semibold tracking-[0.18em] text-chilli uppercase">Catalog</p>
        <h1 className="mt-1 font-display font-semibold">{id ? "Edit product" : "Add product"}</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">Name
          <input required value={name} onChange={(event) => {
            setName(event.target.value);
            if (!id) setSlug(slugify(event.target.value));
          }} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="text-sm font-medium">Slug
          <input required value={slug} onChange={(event) => setSlug(slugify(event.target.value))} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="text-sm font-medium">SKU
          <input value={sku} onChange={(event) => setSku(event.target.value)} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="text-sm font-medium">Stock quantity
          <input required type="number" min="0" value={stock} onChange={(event) => setStock(event.target.value)} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="text-sm font-medium">Category
          <select required value={category} onChange={(event) => setCategory(event.target.value)} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2">
            {categories.map((item) => <option key={item.id} value={item.slug}>{item.name}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">Status
          <select value={status} onChange={(event) => setStatus(event.target.value)} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2">
            <option value="active">Active</option>
            <option value="draft">Draft</option>
          </select>
        </label>
      </div>
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={featured} onChange={(event) => setFeatured(event.target.checked)} />
          Featured product
        </label>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={bestseller} onChange={(event) => setBestseller(event.target.checked)} />
          Best seller
        </label>
      </div>
      <label className="block text-sm font-medium">Description
        <textarea required value={description} onChange={(event) => setDescription(event.target.value)} rows={5} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
      </label>
      <fieldset className="space-y-3 rounded-2xl border border-parchment bg-white p-4">
        <legend className="px-2 text-sm font-semibold">Variants</legend>
        {variants.map((variant, index) => (
          <div key={index} className="grid gap-3 sm:grid-cols-3">
            <input required placeholder="Weight" value={variant.weight} onChange={(event) => setVariants(variants.map((item, itemIndex) => itemIndex === index ? { ...item, weight: event.target.value } : item))} className="rounded-xl border border-parchment px-3 py-2" />
            <input required type="number" min="0" placeholder="Regular price" value={variant.regular} onChange={(event) => setVariants(variants.map((item, itemIndex) => itemIndex === index ? { ...item, regular: event.target.value } : item))} className="rounded-xl border border-parchment px-3 py-2" />
            <input type="number" min="0" placeholder="Sale price" value={variant.sale} onChange={(event) => setVariants(variants.map((item, itemIndex) => itemIndex === index ? { ...item, sale: event.target.value } : item))} className="rounded-xl border border-parchment px-3 py-2" />
          </div>
        ))}
        <button type="button" onClick={() => setVariants([...variants, emptyVariant()])} className="text-sm font-semibold">Add variant</button>
      </fieldset>
      <fieldset className="space-y-3 rounded-2xl border border-parchment bg-white p-4">
        <legend className="px-2 text-sm font-semibold">Images</legend>
        <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          files.forEach((file) => {
            upload(file).catch((caught) => setError(caught instanceof Error ? caught.message : "Upload failed."));
          });
        }} />
        <div className="flex flex-wrap gap-3">
          {images.map((url) => (
            <figure key={url} className="w-24">
              <img src={url} alt="" className="h-24 w-24 rounded-xl object-cover" />
              <button type="button" className="mt-1 text-xs text-chilli" onClick={() => setImages(images.filter((item) => item !== url))}>Remove</button>
            </figure>
          ))}
        </div>
      </fieldset>
      {error ? <p className="text-sm text-chilli">{error}</p> : null}
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={pending || images.length === 0} className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-ivory disabled:opacity-60">
          {pending ? "Saving…" : "Save product"}
        </button>
        {id ? (
          <button
            type="button"
            className="rounded-full border border-parchment px-5 py-3 text-sm font-semibold"
            onClick={async () => {
              const body = await adminFetch<{ data: { id: number } }>(`/admin/products/${id}/duplicate`, { method: "POST" });
              navigate(`/admin/products/${body.data.id}`);
            }}
          >
            Duplicate product
          </button>
        ) : null}
      </div>
    </form>
  );
}
