import { FormEvent, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { adminFetch } from "@/lib/adminApi";
import { formatINR } from "@/utils/format";

interface OrderDetail {
  id: number;
  order_number: string;
  status: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping: {
    line1: string;
    line2: string | null;
    city: string;
    state: string;
    postal_code: string;
  };
  payment_method: string;
  payment_status: string;
  tracking_number: string | null;
  courier: string | null;
  subtotal: number;
  discount: number;
  shipping_amount: number;
  tax_amount?: number;
  total: number;
  notes: string | null;
  items?: Array<{
    id: number;
    name: string;
    weight: string;
    quantity: number;
    line_total: number;
  }>;
  history?: Array<{ id: number; status: string; note: string | null; created_at: string }>;
}

const statuses = ["pending", "processing", "shipped", "delivered", "cancelled"];
const payments = ["unpaid", "paid", "refunded"];

export function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [status, setStatus] = useState("pending");
  const [payment, setPayment] = useState("unpaid");
  const [tracking, setTracking] = useState("");
  const [courier, setCourier] = useState("");
  const [error, setError] = useState("");

  function apply(next: OrderDetail) {
    setOrder(next);
    setStatus(next.status);
    setPayment(next.payment_status);
    setTracking(next.tracking_number ?? "");
    setCourier(next.courier ?? "");
  }

  useEffect(() => {
    adminFetch<{ data: OrderDetail }>(`/admin/orders/${id}`)
      .then((body) => apply(body.data))
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load the order."));
  }, [id]);

  async function save(event: FormEvent) {
    event.preventDefault();
    setError("");
    try {
      const body = await adminFetch<{ data: OrderDetail }>(`/admin/orders/${id}`, {
        method: "PATCH",
        body: JSON.stringify({
          status,
          payment_status: payment,
          tracking_number: tracking || null,
          courier: courier || null,
        }),
      });
      apply(body.data);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update the order.");
    }
  }

  if (error && !order) return <p className="text-chilli">{error}</p>;
  if (!order) return <p className="text-ink-muted">Loading order…</p>;

  return (
    <div className="space-y-6">
      <Link to="/admin/orders" className="text-sm font-semibold text-ink-muted">Back to orders</Link>
      <h1 className="font-display text-4xl font-semibold">{order.order_number}</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-2 rounded-2xl border border-parchment bg-white p-5 text-sm">
          <h2 className="font-display text-2xl font-semibold">Customer</h2>
          <p>{order.customer_name}</p>
          <p>{order.customer_email}</p>
          <p>{order.customer_phone}</p>
          <h3 className="pt-3 font-semibold">Shipping address</h3>
          <p>{order.shipping.line1}</p>
          {order.shipping.line2 ? <p>{order.shipping.line2}</p> : null}
          <p>{order.shipping.city}, {order.shipping.state} {order.shipping.postal_code}</p>
        </section>
        <form onSubmit={save} className="space-y-3 rounded-2xl border border-parchment bg-white p-5">
          <label className="block text-sm font-medium">Order status
            <select value={status} onChange={(event) => setStatus(event.target.value)} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2">
              {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium">Payment status
            <select value={payment} onChange={(event) => setPayment(event.target.value)} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2">
              {payments.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <p className="text-sm text-ink-muted">Payment method: {order.payment_method}</p>
          <label className="block text-sm font-medium">Tracking number
            <input value={tracking} onChange={(event) => setTracking(event.target.value)} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
          </label>
          <label className="block text-sm font-medium">Courier
            <input value={courier} onChange={(event) => setCourier(event.target.value)} className="mt-1 w-full rounded-xl border border-parchment px-3 py-2" />
          </label>
          {error ? <p className="text-sm text-chilli">{error}</p> : null}
          <div className="flex gap-3">
            <button type="submit" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ivory">Save</button>
            <button type="button" className="rounded-full border border-chilli px-4 py-2 text-sm font-semibold text-chilli" onClick={() => setStatus("cancelled")}>
              Mark cancelled
            </button>
          </div>
        </form>
      </div>
      <section className="rounded-2xl border border-parchment bg-white p-5">
        <h2 className="font-display text-2xl font-semibold">Items</h2>
        <ul className="mt-3 divide-y divide-parchment text-sm">
          {order.items?.map((item) => (
            <li key={item.id} className="flex justify-between py-2">
              <span>{item.name} · {item.weight} × {item.quantity}</span>
              <span>{formatINR(item.line_total)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-1 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatINR(order.subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Discount</dt><dd>{formatINR(order.discount)}</dd></div>
          <div className="flex justify-between"><dt>Shipping</dt><dd>{formatINR(order.shipping_amount)}</dd></div>
          <div className="flex justify-between"><dt>Tax</dt><dd>{formatINR(order.tax_amount ?? 0)}</dd></div>
          <div className="flex justify-between font-semibold"><dt>Total</dt><dd>{formatINR(order.total)}</dd></div>
        </dl>
      </section>
      <section className="rounded-2xl border border-parchment bg-white p-5">
        <h2 className="font-display text-2xl font-semibold">Order history</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {order.history?.map((event) => (
            <li key={event.id}>
              <span className="font-semibold capitalize">{event.status}</span>
              {event.note ? ` — ${event.note}` : ""}
              <span className="text-ink-muted"> · {new Date(event.created_at).toLocaleString("en-IN")}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
