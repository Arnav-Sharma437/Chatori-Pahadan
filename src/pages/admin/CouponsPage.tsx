import { FormEvent, useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminApi";
import { formatINR } from "@/utils/format";

interface CouponRow {
  id: number;
  code: string;
  type: "percent" | "fixed";
  value: number;
  min_subtotal: number;
  starts_at: string | null;
  expires_at: string | null;
  usage_limit: number | null;
  used_count: number;
  is_active: boolean;
}

const blank = {
  code: "",
  type: "percent" as "percent" | "fixed",
  value: "10",
  min_subtotal: "0",
  starts_at: "",
  expires_at: "",
  usage_limit: "",
  is_active: true,
};

function dateInput(value: string | null): string {
  return value ? value.slice(0, 10) : "";
}

export function CouponsPage() {
  const [coupons, setCoupons] = useState<CouponRow[]>([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);

  function load() {
    adminFetch<{ data: CouponRow[] }>("/admin/coupons")
      .then((body) => setCoupons(body.data))
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load coupons."));
  }

  useEffect(load, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    setNotice("");
    const payload = {
      code: form.code,
      type: form.type,
      value: Number(form.value),
      min_subtotal: Number(form.min_subtotal || 0),
      starts_at: form.starts_at || null,
      expires_at: form.expires_at || null,
      usage_limit: form.usage_limit === "" ? null : Number(form.usage_limit),
      is_active: form.is_active,
    };
    try {
      if (editing) {
        await adminFetch(`/admin/coupons/${editing}`, { method: "PUT", body: JSON.stringify(payload) });
      } else {
        await adminFetch("/admin/coupons", { method: "POST", body: JSON.stringify(payload) });
      }
      setForm(blank);
      setEditing(null);
      setNotice("Coupon saved.");
      load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the coupon.");
    } finally {
      setPending(false);
    }
  }

  async function remove(coupon: CouponRow) {
    if (!window.confirm(`Delete ${coupon.code}?`)) return;
    await adminFetch(`/admin/coupons/${coupon.id}`, { method: "DELETE" });
    setNotice("Coupon deleted.");
    load();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="space-y-4">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-chilli uppercase">Sales</p>
        <h1 className="mt-1 font-display font-semibold">Discounts & Coupons</h1>
        {notice ? <p className="text-sm text-forest">{notice}</p> : null}
        {error ? <p className="text-sm text-chilli">{error}</p> : null}
        <ul className="divide-y divide-parchment rounded-2xl border border-parchment bg-white">
          {coupons.length === 0 ? <li className="px-4 py-6 text-sm text-ink-muted">No coupons yet.</li> : null}
          {coupons.map((coupon) => (
            <li key={coupon.id} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
              <div>
                <p className="font-semibold">{coupon.code}</p>
                <p className="text-ink-muted">
                  {coupon.type === "percent" ? `${coupon.value}%` : formatINR(coupon.value)} · min {formatINR(coupon.min_subtotal)} · used {coupon.used_count}{coupon.usage_limit ? `/${coupon.usage_limit}` : ""} · {coupon.is_active ? "Active" : "Inactive"}
                </p>
              </div>
              <div>
                <button type="button" className="font-semibold" onClick={() => {
                  setEditing(coupon.id);
                  setForm({
                    code: coupon.code,
                    type: coupon.type,
                    value: String(coupon.value),
                    min_subtotal: String(coupon.min_subtotal),
                    starts_at: dateInput(coupon.starts_at),
                    expires_at: dateInput(coupon.expires_at),
                    usage_limit: coupon.usage_limit == null ? "" : String(coupon.usage_limit),
                    is_active: coupon.is_active,
                  });
                }}>Edit</button>
                <button type="button" className="ml-3 text-chilli" onClick={() => remove(coupon)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-parchment bg-white p-4">
        <h2 className="font-display text-2xl font-semibold">{editing ? "Edit coupon" : "New coupon"}</h2>
        <label className="block text-sm font-medium">Code
          <input required value={form.code} onChange={(event) => setForm({ ...form, code: event.target.value.toUpperCase() })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">Type
          <select value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value as "percent" | "fixed" })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2">
            <option value="percent">Percentage</option>
            <option value="fixed">Fixed amount</option>
          </select>
        </label>
        <label className="block text-sm font-medium">{form.type === "percent" ? "Percent off" : "Amount off (INR)"}
          <input required type="number" min="1" max={form.type === "percent" ? 100 : undefined} value={form.value} onChange={(event) => setForm({ ...form, value: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">Minimum order value
          <input type="number" min="0" value={form.min_subtotal} onChange={(event) => setForm({ ...form, min_subtotal: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">Starts
          <input type="date" value={form.starts_at} onChange={(event) => setForm({ ...form, starts_at: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">Expires
          <input type="date" value={form.expires_at} onChange={(event) => setForm({ ...form, expires_at: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">Usage limit
          <input type="number" min="1" value={form.usage_limit} placeholder="Unlimited" onChange={(event) => setForm({ ...form, usage_limit: event.target.value })} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
        </label>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={form.is_active} onChange={(event) => setForm({ ...form, is_active: event.target.checked })} />
          Active
        </label>
        <button type="submit" disabled={pending} className="w-full rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ivory disabled:opacity-60">
          {pending ? "Saving…" : "Save coupon"}
        </button>
      </form>
    </div>
  );
}
