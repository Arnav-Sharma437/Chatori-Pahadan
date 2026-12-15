import { FormEvent, useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminApi";

interface SettingsForm {
  store_name: string;
  contact_email: string | null;
  contact_phone: string | null;
  contact_address: string | null;
  currency: string;
  shipping_charge: number;
  free_shipping_threshold: number;
  tax_rate: number;
  tax_inclusive: boolean;
  cod_enabled: boolean;
  prepaid_enabled: boolean;
  payment_provider: string | null;
  payment_key: string | null;
  delivery_note: string | null;
  delivery_days: string | null;
  logo_url: string | null;
  footer_logo_url: string | null;
  favicon_url: string | null;
}

export function BrandingPage() {
  const [settings, setSettings] = useState<SettingsForm | null>(null);
  const [logo, setLogo] = useState("");
  const [footerLogo, setFooterLogo] = useState("");
  const [favicon, setFavicon] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    adminFetch<{ data: SettingsForm }>("/admin/settings")
      .then((body) => {
        setSettings(body.data);
        setLogo(body.data.logo_url ?? "");
        setFooterLogo(body.data.footer_logo_url ?? "");
        setFavicon(body.data.favicon_url ?? "");
      })
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load branding."));
  }, []);

  async function upload(file: File, field: "logo" | "footer" | "favicon") {
    const data = new FormData();
    data.set("image", file);
    data.set("folder", "branding");
    const result = await adminFetch<{ url: string }>("/admin/uploads", { method: "POST", body: data });
    if (field === "logo") setLogo(result.url);
    if (field === "footer") setFooterLogo(result.url);
    if (field === "favicon") setFavicon(result.url);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!settings) return;
    setPending(true);
    setError("");
    setNotice("");
    try {
      await adminFetch("/admin/settings", {
        method: "PUT",
        body: JSON.stringify({
          ...settings,
          payment_secret: null,
          payment_webhook_secret: null,
          logo_url: logo || null,
          footer_logo_url: footerLogo || null,
          favicon_url: favicon || null,
        }),
      });
      setNotice("Branding saved. The navbar, footer, and browser tab use these images.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save branding.");
    } finally {
      setPending(false);
    }
  }

  if (!settings && !error) return <p className="text-ink-muted">Loading branding…</p>;

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-[11px] font-semibold tracking-[0.18em] text-chilli uppercase">Storefront</p>
        <h1 className="mt-1 font-display font-semibold">Store Branding</h1>
        <p className="mt-2 text-sm text-ink-muted">Upload a main logo, an optional footer logo, and a favicon. Leave a field empty to keep the current HimSwad mark.</p>
      </div>
      {notice ? <p className="text-sm text-forest">{notice}</p> : null}
      {error ? <p className="text-sm text-chilli">{error}</p> : null}
      <section className="space-y-3 rounded-2xl border border-parchment bg-white p-5">
        <h2 className="font-display text-2xl font-semibold">Main logo</h2>
        <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) upload(file, "logo").catch((caught) => setError(caught instanceof Error ? caught.message : "Upload failed."));
        }} />
        {logo ? <img src={logo} alt="Main logo preview" className="h-16 w-auto rounded-xl bg-ivory p-2" /> : <p className="text-sm text-ink-muted">Navbar keeps the current logo until you upload one.</p>}
      </section>
      <section className="space-y-3 rounded-2xl border border-parchment bg-white p-5">
        <h2 className="font-display text-2xl font-semibold">Footer logo</h2>
        <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) upload(file, "footer").catch((caught) => setError(caught instanceof Error ? caught.message : "Upload failed."));
        }} />
        {footerLogo ? <img src={footerLogo} alt="Footer logo preview" className="h-16 w-auto rounded-xl bg-forest p-2" /> : <p className="text-sm text-ink-muted">The footer uses the main logo when this is empty.</p>}
      </section>
      <section className="space-y-3 rounded-2xl border border-parchment bg-white p-5">
        <h2 className="font-display text-2xl font-semibold">Favicon</h2>
        <input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/x-icon,.ico" onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) upload(file, "favicon").catch((caught) => setError(caught instanceof Error ? caught.message : "Upload failed."));
        }} />
        {favicon ? <img src={favicon} alt="Favicon preview" className="h-8 w-8" /> : <p className="text-sm text-ink-muted">The browser tab keeps the current icon until you upload one.</p>}
      </section>
      <button type="submit" disabled={pending || !settings} className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-ivory disabled:opacity-60">
        {pending ? "Saving…" : "Save branding"}
      </button>
    </form>
  );
}
