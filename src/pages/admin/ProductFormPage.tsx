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

const DEFAULT_TASTING_NOTES = [
  "Bold & Spicy",
  "Sun-Cured",
  "Kachi Ghani Mustard",
  "Traditional Spice",
  "No Artificial Preservatives",
];

const DEFAULT_INGREDIENTS = [
  "Raw Mountain Produce",
  "Cold-Pressed Mustard Oil",
  "Red Chillies",
  "Fenugreek & Fennel",
  "Rock Salt",
];

const DEFAULT_HIGHLIGHTS = [
  "21-day natural Himalayan sun-curing",
  "100% cold-pressed Kachi Ghani mustard oil",
  "Zero synthetic vinegar or artificial preservatives",
  "Hand-packed in reusable, cushioned glass jars",
  "Small-batch from Himachal kitchens",
];

function filled(lines: string[]) {
  const values = lines.map((line) => line.trim()).filter(Boolean);
  return values;
}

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
  const [video, setVideo] = useState("");
  const [variants, setVariants] = useState<VariantInput[]>([emptyVariant()]);
  const [tastingNotes, setTastingNotes] = useState<string[]>(DEFAULT_TASTING_NOTES);
  const [ingredients, setIngredients] = useState<string[]>(DEFAULT_INGREDIENTS);
  const [highlights, setHighlights] = useState<string[]>(DEFAULT_HIGHLIGHTS);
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
      video_url: string | null;
      variants: Array<{ weight: string; price: number; compare_at_price: number | null }>;
      tasting_notes: string[];
      ingredients: string[];
      highlights: string[];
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
      setVideo(product.video_url ?? "");
      setVariants(product.variants.map((variant) => ({
        weight: variant.weight,
        regular: String(variant.compare_at_price ?? variant.price),
        sale: variant.compare_at_price ? String(variant.price) : "",
      })));
      setTastingNotes(product.tasting_notes?.length ? product.tasting_notes : DEFAULT_TASTING_NOTES);
      setIngredients(product.ingredients?.length ? product.ingredients : DEFAULT_INGREDIENTS);
      setHighlights(product.highlights?.length ? product.highlights : DEFAULT_HIGHLIGHTS);
    });
  }, [id]);

  async function upload(file: File) {
    const form = new FormData();
    form.set("image", file);
    const result = await adminFetch<{ url: string }>("/admin/uploads", { method: "POST", body: form });
    setImages((current) => [...current, result.url]);
  }

  async function uploadVideo(file: File) {
    const form = new FormData();
    form.set("video", file);
    form.set("folder", "products");
    const result = await adminFetch<{ url: string }>("/admin/uploads", { method: "POST", body: form });
    setVideo(result.url);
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
        video_url: video || null,
        gallery_images: images,
        stock_quantity: Number(stock),
        status,
        is_featured: featured,
        is_bestseller: bestseller,
        tasting_notes: filled(tastingNotes),
        ingredients: filled(ingredients),
        highlights: filled(highlights),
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
      <ListEditor
        title="Ingredients & tasting notes"
        hint="Shown on the product page under What Goes Inside. These five lines start the same on every product. Change them only for this jar."
        groups={[
          { label: "Tasting notes", lines: tastingNotes, setLines: setTastingNotes },
          { label: "Ingredients", lines: ingredients, setLines: setIngredients },
        ]}
      />
      <ListEditor
        title="Product highlights & benefits"
        hint="Shown on the product page under Why Pahadi Kitchens. Five starter lines, editable per product."
        groups={[{ label: "Highlights", lines: highlights, setLines: setHighlights }]}
      />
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
      <fieldset className="space-y-3 rounded-2xl border border-parchment bg-white p-4">
        <legend className="px-2 text-sm font-semibold">Product video</legend>
        <p className="text-xs text-ink-muted">Optional. MP4, WEBM, or MOV. It plays on the product page under the photos.</p>
        <input type="file" accept="video/mp4,video/webm,video/quicktime" onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) uploadVideo(file).catch((caught) => setError(caught instanceof Error ? caught.message : "Video upload failed."));
        }} />
        {video ? (
          <div className="space-y-2">
            <video src={video} controls className="max-h-48 w-full rounded-xl bg-ink" />
            <button type="button" className="text-xs text-chilli" onClick={() => setVideo("")}>Remove video</button>
          </div>
        ) : null}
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

function ListEditor({
  title,
  hint,
  groups,
}: {
  title: string;
  hint: string;
  groups: Array<{ label: string; lines: string[]; setLines: (lines: string[]) => void }>;
}) {
  return (
    <fieldset className="space-y-4 rounded-2xl border border-parchment bg-white p-4">
      <legend className="px-2 text-sm font-semibold">{title}</legend>
      <p className="text-xs text-ink-muted">{hint}</p>
      {groups.map((group) => (
        <div key={group.label} className="space-y-2">
          <p className="text-xs font-semibold tracking-wide text-ink uppercase">{group.label}</p>
          {group.lines.map((line, index) => (
            <div key={`${group.label}-${index}`} className="flex gap-2">
              <input
                value={line}
                onChange={(event) => group.setLines(group.lines.map((item, itemIndex) => itemIndex === index ? event.target.value : item))}
                className="w-full rounded-xl border border-parchment px-3 py-2 text-sm"
              />
              <button
                type="button"
                className="shrink-0 text-xs font-semibold text-chilli"
                onClick={() => group.setLines(group.lines.filter((_, itemIndex) => itemIndex !== index))}
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            className="text-sm font-semibold"
            onClick={() => group.setLines([...group.lines, ""])}
          >
            Add {group.label.toLowerCase().replace(/s$/, "")}
          </button>
        </div>
      ))}
    </fieldset>
  );
}
