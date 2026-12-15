import { FormEvent, useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminApi";

interface SettingsForm {
  store_name: string;
  contact_email: string;
  contact_phone: string;
  contact_address: string;
  currency: string;
  shipping_charge: string;
  free_shipping_threshold: string;
  tax_rate: string;
  tax_inclusive: boolean;
  cod_enabled: boolean;
  prepaid_enabled: boolean;
  payment_provider: string;
  payment_key: string;
  payment_secret: string;
  payment_webhook_secret: string;
  delivery_note: string;
  delivery_days: string;
  logo_url: string;
  favicon_url: string;
}

const empty: SettingsForm = {
  store_name: "HimSwad",
  contact_email: "",
  contact_phone: "",
  contact_address: "",
  currency: "INR",
  shipping_charge: "0",
  free_shipping_threshold: "1200",
  tax_rate: "0",
  tax_inclusive: true,
  cod_enabled: true,
  prepaid_enabled: false,
  payment_provider: "",
  payment_key: "",
  payment_secret: "",
  payment_webhook_secret: "",
  delivery_note: "",
  delivery_days: "",
  logo_url: "",
  favicon_url: "",
};

export function SettingsPage() {
  const [form, setForm] = useState(empty);
  const [secretSet, setSecretSet] = useState(false);
  const [webhookSet, setWebhookSet] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminFetch<{ data: SettingsForm & { payment_secret_set: boolean; payment_webhook_secret_set: boolean } }>("/admin/settings")
      .then((body) => {
        setSecretSet(body.data.payment_secret_set);
        setWebhookSet(body.data.payment_webhook_secret_set);
        setForm({
          ...empty,
          ...body.data,
          contact_email: body.data.contact_email ?? "",
          contact_phone: body.data.contact_phone ?? "",
          contact_address: body.data.contact_address ?? "",
          payment_provider: body.data.payment_provider ?? "",
          payment_key: body.data.payment_key ?? "",
          payment_secret: "",
          payment_webhook_secret: "",
          delivery_note: body.data.delivery_note ?? "",
          delivery_days: body.data.delivery_days ?? "",
          logo_url: body.data.logo_url ?? "",
          favicon_url: body.data.favicon_url ?? "",
          shipping_charge: String(body.data.shipping_charge),
          free_shipping_threshold: String(body.data.free_shipping_threshold),
          tax_rate: String(body.data.tax_rate),
        });
      })
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load settings."))
      .finally(() => setLoading(false));
  }, []);

  async function upload(file: File, field: "logo_url" | "favicon_url") {
    const data = new FormData();
    data.set("image", file);
    data.set("folder", "branding");
    const result = await adminFetch<{ url: string }>("/admin/uploads", { method: "POST", body: data });
    setForm((current) => ({ ...current, [field]: result.url }));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    setNotice("");
    try {
      const body = await adminFetch<{ data: { payment_secret_set: boolean; payment_webhook_secret_set: boolean } }>("/admin/settings", {
        method: "PUT",
        body: JSON.stringify({
          ...form,
          contact_email: form.contact_email || null,
          contact_phone: form.contact_phone || null,
          contact_address: form.contact_address || null,
          shipping_charge: Number(form.shipping_charge),
          free_shipping_threshold: Number(form.free_shipping_threshold),
          tax_rate: Number(form.tax_rate),
          payment_provider: form.payment_provider || null,
          payment_key: form.payment_key || null,
          payment_secret: form.payment_secret || null,
          payment_webhook_secret: form.payment_webhook_secret || null,
          delivery_note: form.delivery_note || null,
          delivery_days: form.delivery_days || null,
          logo_url: form.logo_url || null,
          favicon_url: form.favicon_url || null,
        }),
      });
      setSecretSet(body.data.payment_secret_set);
      setWebhookSet(body.data.payment_webhook_secret_set);
      setForm((current) => ({ ...current, payment_secret: "", payment_webhook_secret: "" }));
      setNotice("Store settings saved.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save settings.");
    } finally {
      setPending(false);
    }
  }

  if (loading) return <p className="text-ink-muted">Loading settings…</p>;

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl space-y-8">
      <h1 className="font-display text-4xl font-semibold">Store settings</h1>
      {notice ? <p className="text-sm text-forest">{notice}</p> : null}
      {error ? <p className="text-sm text-chilli">{error}</p> : null}
      <section className="space-y-3 rounded-2xl border border-parchment bg-white p-5">
        <h2 className="font-display text-2xl font-semibold">Branding</h2>
        <label className="block text-sm font-medium">Logo
          <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) upload(file, "logo_url").catch((caught) => setError(caught instanceof Error ? caught.message : "Upload failed."));
          }} />
        </label>
        {form.logo_url ? <img src={form.logo_url} alt="Logo preview" className="h-16 w-auto rounded-xl bg-ivory p-2" /> : <p className="text-sm text-ink-muted">The current HimSwad logo stays until you upload a new one.</p>}
        <label className="block text-sm font-medium">Favicon
          <input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/x-icon,.ico" onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) upload(file, "favicon_url").catch((caught) => setError(caught instanceof Error ? caught.message : "Upload failed."));
          }} />
        </label>
        {form.favicon_url ? <img src={form.favicon_url} alt="Favicon preview" className="h-8 w-8" /> : null}
      </section>
      <section className="grid gap-3 rounded-2xl border border-parchment bg-white p-5 sm:grid-cols-2">
        <h2 className="font-display text-2xl font-semibold sm:col-span-2">Store</h2>
        <label className="text-sm font-medium">Name
          <input required value={form.store_name} onChange={(event) => setForm({ ...form, store_name: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="text-sm font-medium">Currency
          <input value="INR" readOnly className="mt-1 w-full rounded-xl border border-parchment bg-ivory px-3 py-2" />
        </label>
        <label className="text-sm font-medium">Email
          <input type="email" value={form.contact_email} onChange={(event) => setForm({ ...form, contact_email: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="text-sm font-medium">Phone
          <input value={form.contact_phone} onChange={(event) => setForm({ ...form, contact_phone: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="text-sm font-medium sm:col-span-2">Address
          <textarea value={form.contact_address} onChange={(event) => setForm({ ...form, contact_address: event.target.value })} rows={2} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
      </section>
      <section className="grid gap-3 rounded-2xl border border-parchment bg-white p-5 sm:grid-cols-2">
        <h2 className="font-display text-2xl font-semibold sm:col-span-2">Shipping and tax</h2>
        <label className="text-sm font-medium">Shipping charge (INR)
          <input required type="number" min="0" value={form.shipping_charge} onChange={(event) => setForm({ ...form, shipping_charge: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="text-sm font-medium">Free shipping above (INR)
          <input required type="number" min="0" value={form.free_shipping_threshold} onChange={(event) => setForm({ ...form, free_shipping_threshold: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="text-sm font-medium">Tax rate (%)
          <input required type="number" min="0" max="100" value={form.tax_rate} onChange={(event) => setForm({ ...form, tax_rate: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="flex items-center gap-2 self-end text-sm font-medium">
          <input type="checkbox" checked={form.tax_inclusive} onChange={(event) => setForm({ ...form, tax_inclusive: event.target.checked })} />
          Prices already include tax
        </label>
        <label className="text-sm font-medium">Delivery window
          <input value={form.delivery_days} onChange={(event) => setForm({ ...form, delivery_days: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="text-sm font-medium">Delivery note
          <input value={form.delivery_note} onChange={(event) => setForm({ ...form, delivery_note: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
      </section>
      <section className="grid gap-3 rounded-2xl border border-parchment bg-white p-5 sm:grid-cols-2">
        <h2 className="font-display text-2xl font-semibold sm:col-span-2">Payments</h2>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={form.cod_enabled} onChange={(event) => setForm({ ...form, cod_enabled: event.target.checked })} />
          Cash on delivery
        </label>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={form.prepaid_enabled} onChange={(event) => setForm({ ...form, prepaid_enabled: event.target.checked })} />
          Prepaid checkout
        </label>
        <label className="text-sm font-medium">Provider
          <input value={form.payment_provider} placeholder="razorpay" onChange={(event) => setForm({ ...form, payment_provider: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="text-sm font-medium">Publishable key
          <input value={form.payment_key} onChange={(event) => setForm({ ...form, payment_key: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="text-sm font-medium">Secret key
          <input type="password" value={form.payment_secret} placeholder={secretSet ? "Saved. Leave blank to keep it." : "Not saved"} onChange={(event) => setForm({ ...form, payment_secret: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" autoComplete="new-password" />
        </label>
        <label className="text-sm font-medium">Webhook secret
          <input type="password" value={form.payment_webhook_secret} placeholder={webhookSet ? "Saved. Leave blank to keep it." : "Not saved"} onChange={(event) => setForm({ ...form, payment_webhook_secret: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" autoComplete="new-password" />
        </label>
        <p className="text-sm text-ink-muted sm:col-span-2">Prepaid orders stay unpaid until a gateway confirms the payment. Saving these keys does not mark any order as paid.</p>
      </section>
      <button type="submit" disabled={pending} className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-ivory disabled:opacity-60">
        {pending ? "Saving…" : "Save settings"}
      </button>
    </form>
  );
}
