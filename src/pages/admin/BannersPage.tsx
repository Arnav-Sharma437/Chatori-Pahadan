import { FormEvent, useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminApi";

interface BannerRow {
  id: number;
  placement: "hero" | "campaign";
  heading: string | null;
  subtitle: string | null;
  description: string | null;
  cta_text: string | null;
  cta_link: string | null;
  desktop_image: string;
  mobile_image: string | null;
  sort_order: number;
  is_visible: boolean;
}

const blank = {
  placement: "campaign" as "hero" | "campaign",
  heading: "",
  subtitle: "",
  description: "",
  cta_text: "",
  cta_link: "",
  desktop_image: "",
  mobile_image: "",
  sort_order: "0",
  is_visible: false,
};

export function BannersPage() {
  const [banners, setBanners] = useState<BannerRow[]>([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);

  function load() {
    adminFetch<{ data: BannerRow[] }>("/admin/banners")
      .then((body) => setBanners(body.data))
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load banners."));
  }

  useEffect(load, []);

  async function upload(file: File, field: "desktop_image" | "mobile_image") {
    const data = new FormData();
    data.set("image", file);
    data.set("folder", "banners");
    const result = await adminFetch<{ url: string }>("/admin/uploads", { method: "POST", body: data });
    setForm((current) => ({ ...current, [field]: result.url }));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    setNotice("");
    const payload = {
      placement: form.placement,
      heading: form.heading || null,
      subtitle: form.subtitle || null,
      description: form.description || null,
      cta_text: form.cta_text || null,
      cta_link: form.cta_link || null,
      desktop_image: form.desktop_image,
      mobile_image: form.mobile_image || null,
      sort_order: Number(form.sort_order),
      is_visible: form.is_visible,
    };
    try {
      if (editing) {
        await adminFetch(`/admin/banners/${editing}`, { method: "PUT", body: JSON.stringify(payload) });
      } else {
        await adminFetch("/admin/banners", { method: "POST", body: JSON.stringify(payload) });
      }
      setForm(blank);
      setEditing(null);
      setNotice(payload.is_visible ? "Banner published." : "Banner saved. It stays hidden until you mark it visible.");
      load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the banner.");
    } finally {
      setPending(false);
    }
  }

  async function move(banner: BannerRow, direction: -1 | 1) {
    const ordered = [...banners].sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
    const index = ordered.findIndex((item) => item.id === banner.id);
    const neighbor = ordered[index + direction];
    if (!neighbor) return;
    const currentOrder = banner.sort_order;
    await saveOrder(banner, neighbor.sort_order);
    await saveOrder(neighbor, currentOrder);
    setNotice("Banner order saved.");
    load();
  }

  async function saveOrder(banner: BannerRow, sortOrder: number) {
    await adminFetch(`/admin/banners/${banner.id}`, {
      method: "PUT",
      body: JSON.stringify({
        placement: banner.placement,
        heading: banner.heading,
        subtitle: banner.subtitle,
        description: banner.description,
        cta_text: banner.cta_text,
        cta_link: banner.cta_link,
        desktop_image: banner.desktop_image,
        mobile_image: banner.mobile_image,
        sort_order: sortOrder,
        is_visible: banner.is_visible,
      }),
    });
  }

  async function remove(banner: BannerRow) {
    if (!window.confirm("Delete this banner?")) return;
    await adminFetch(`/admin/banners/${banner.id}`, { method: "DELETE" });
    setNotice("Banner deleted.");
    load();
  }

  const visibleCount = banners.filter((banner) => banner.is_visible && banner.placement === form.placement).length;

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
      <div className="space-y-5">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-chilli uppercase">Storefront</p>
          <h1 className="mt-1 font-display font-semibold">Banners</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">One visible banner stays as a still image. Two or more in the same place become a slider. Hidden banners do not replace the current homepage art.</p>
        </div>
        {notice ? <p className="rounded-xl bg-[#eef6ea] px-4 py-3 text-sm text-forest">{notice}</p> : null}
        {error ? <p className="rounded-xl bg-[#fdeeee] px-4 py-3 text-sm text-chilli">{error}</p> : null}
        <div className="space-y-3">
          {banners.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#d9d0c3] bg-white px-6 py-14 text-center">
              <p className="font-display text-xl font-semibold">No banners yet</p>
              <p className="mt-1 text-sm text-ink-muted">The homepage keeps its current images until you publish one.</p>
            </div>
          ) : null}
          {banners.map((banner) => (
            <article key={banner.id} className="flex flex-col gap-4 rounded-2xl border border-[#e7e0d4] bg-white p-3 shadow-[0_1px_2px_rgba(28,22,18,0.04)] sm:flex-row sm:items-center">
              <img src={banner.desktop_image} alt="" className="h-28 w-full rounded-xl object-cover sm:h-20 sm:w-36" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">{banner.heading || "Untitled banner"}</p>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${banner.is_visible ? "bg-[#e7f3df] text-[#246016]" : "bg-[#f3eee6] text-ink-muted"}`}>
                    {banner.is_visible ? "Visible" : "Hidden"}
                  </span>
                </div>
                <p className="mt-1 text-sm text-ink-muted capitalize">{banner.placement} · order {banner.sort_order}</p>
              </div>
              <div className="flex flex-wrap gap-1">
                <button type="button" className="rounded-lg px-2.5 py-1.5 text-sm font-medium hover:bg-[#f6f1ea]" onClick={() => move(banner, -1)}>Up</button>
                <button type="button" className="rounded-lg px-2.5 py-1.5 text-sm font-medium hover:bg-[#f6f1ea]" onClick={() => move(banner, 1)}>Down</button>
                <button type="button" className="rounded-lg px-2.5 py-1.5 text-sm font-semibold hover:bg-[#f6f1ea]" onClick={() => {
                  setEditing(banner.id);
                  setForm({
                    placement: banner.placement,
                    heading: banner.heading ?? "",
                    subtitle: banner.subtitle ?? "",
                    description: banner.description ?? "",
                    cta_text: banner.cta_text ?? "",
                    cta_link: banner.cta_link ?? "",
                    desktop_image: banner.desktop_image,
                    mobile_image: banner.mobile_image ?? "",
                    sort_order: String(banner.sort_order),
                    is_visible: banner.is_visible,
                  });
                }}>Edit</button>
                <button type="button" className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-chilli hover:bg-[#fdeeee]" onClick={() => remove(banner)}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-[#e7e0d4] bg-white p-5 shadow-[0_1px_2px_rgba(28,22,18,0.04)] xl:sticky xl:top-20">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-ink-muted uppercase">{editing ? "Editing" : "Create"}</p>
          <h2 className="mt-1 font-display text-2xl font-semibold">{editing ? "Edit banner" : "New banner"}</h2>
        </div>
        <label className="block text-sm font-medium">Placement
          <select value={form.placement} onChange={(event) => setForm({ ...form, placement: event.target.value as "hero" | "campaign" })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2">
            <option value="hero">Homepage hero</option>
            <option value="campaign">Campaign row</option>
          </select>
        </label>
        <label className="block text-sm font-medium">Heading
          <input value={form.heading} onChange={(event) => setForm({ ...form, heading: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">Subtitle
          <input value={form.subtitle} onChange={(event) => setForm({ ...form, subtitle: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">Description
          <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} rows={3} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">Button text
          <input value={form.cta_text} onChange={(event) => setForm({ ...form, cta_text: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">Button link
          <input value={form.cta_link} placeholder="/shop" onChange={(event) => setForm({ ...form, cta_link: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">Display order
          <input type="number" min="0" value={form.sort_order} onChange={(event) => setForm({ ...form, sort_order: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">Desktop image
          <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) upload(file, "desktop_image").catch((caught) => setError(caught instanceof Error ? caught.message : "Upload failed."));
          }} />
        </label>
        <label className="block text-sm font-medium">Mobile image
          <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) upload(file, "mobile_image").catch((caught) => setError(caught instanceof Error ? caught.message : "Upload failed."));
          }} />
        </label>
        {form.desktop_image ? (
          <figure className="overflow-hidden rounded-xl border border-parchment">
            <img src={form.desktop_image} alt="Desktop preview" className="hidden h-40 w-full object-cover sm:block" />
            <img src={form.mobile_image || form.desktop_image} alt="Mobile preview" className="h-40 w-full object-cover sm:hidden" />
            <figcaption className="px-3 py-2 text-xs text-ink-muted">
              Preview before publishing. {visibleCount === 0 ? "This will be a still banner." : "This joins a slider with the other visible banners."}
            </figcaption>
          </figure>
        ) : null}
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={form.is_visible} onChange={(event) => setForm({ ...form, is_visible: event.target.checked })} />
          Visible on the storefront
        </label>
        <button type="submit" disabled={pending || !form.desktop_image} className="w-full rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ivory disabled:opacity-60">
          {pending ? "Saving…" : "Save banner"}
        </button>
      </form>
    </div>
  );
}
