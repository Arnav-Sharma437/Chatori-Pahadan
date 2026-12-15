import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminFetch } from "@/lib/adminApi";
import { formatINR } from "@/utils/format";

interface OrderRow {
  id: number;
  order_number: string;
  customer_name: string;
  status: string;
  payment_status: string;
  total: number;
  created_at: string;
}

const statuses = ["", "pending", "processing", "shipped", "delivered", "cancelled"];

export function OrdersPage() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  function load(nextQuery = query, nextStatus = status) {
    const params = new URLSearchParams();
    if (nextQuery) params.set("q", nextQuery);
    if (nextStatus) params.set("status", nextStatus);
    const suffix = params.toString() ? `?${params}` : "";
    adminFetch<{ data: OrderRow[] }>(`/admin/orders${suffix}`)
      .then((body) => setOrders(body.data))
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load orders."));
  }

  useEffect(() => {
    load();
    // Initial list only. Search submits the form.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onSearch(event: FormEvent) {
    event.preventDefault();
    load();
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-semibold tracking-[0.18em] text-chilli uppercase">Sales</p>
        <h1 className="mt-1 font-display font-semibold">Orders</h1>
      </div>
      <form onSubmit={onSearch} className="flex flex-wrap gap-3">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search number, name, email, or phone"
          className="min-w-64 flex-1 rounded-xl border border-parchment bg-white px-3 py-2"
        />
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            load(query, event.target.value);
          }}
          className="rounded-xl border border-parchment bg-white px-3 py-2"
        >
          {statuses.map((item) => (
            <option key={item || "all"} value={item}>{item ? item : "All statuses"}</option>
          ))}
        </select>
        <button type="submit" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ivory">Search</button>
      </form>
      {error ? <p className="text-chilli">{error}</p> : null}
      <div className="overflow-x-auto rounded-2xl border border-parchment bg-white">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-parchment text-xs tracking-wide text-ink-muted uppercase">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-parchment/70">
                <td className="px-4 py-3">
                  <Link to={`/admin/orders/${order.id}`} className="font-semibold">{order.order_number}</Link>
                  <p className="text-ink-muted">{new Date(order.created_at).toLocaleString("en-IN")}</p>
                </td>
                <td className="px-4 py-3">{order.customer_name}</td>
                <td className="px-4 py-3 capitalize">{order.status}</td>
                <td className="px-4 py-3 capitalize">{order.payment_status}</td>
                <td className="px-4 py-3">{formatINR(order.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
