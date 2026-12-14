import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminFetch } from "@/lib/adminApi";
import { formatINR } from "@/utils/format";

interface DashboardData {
  total_sales: number;
  total_orders: number;
  total_products: number;
  total_customers: number;
  pending_orders: number;
  recent_orders: Array<{
    id: number;
    order_number: string;
    customer_name: string;
    status: string;
    total: number;
  }>;
  sales_overview: Array<{ date: string; total: number }>;
  best_sellers: Array<{ name: string; units: number; revenue: number }>;
}

export function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    adminFetch<DashboardData>("/admin/dashboard")
      .then(setData)
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load the dashboard."));
  }, []);

  if (error) return <p className="text-chilli">{error}</p>;
  if (!data) return <p className="text-ink-muted">Loading dashboard…</p>;

  const cards = [
    ["Total sales", formatINR(data.total_sales)],
    ["Total orders", String(data.total_orders)],
    ["Total products", String(data.total_products)],
    ["Total customers", String(data.total_customers)],
    ["Pending orders", String(data.pending_orders)],
  ];

  return (
    <div className="space-y-8">
      <h1 className="font-display text-4xl font-semibold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map(([label, value]) => (
          <section key={label} className="rounded-2xl border border-parchment bg-white p-4">
            <p className="text-xs font-semibold tracking-wide text-ink-muted uppercase">{label}</p>
            <p className="mt-2 font-display text-2xl font-semibold">{value}</p>
          </section>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-parchment bg-white p-5">
          <h2 className="font-display text-2xl font-semibold">Sales overview</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {data.sales_overview.length === 0 ? <li className="text-ink-muted">No sales in the last 7 days.</li> : null}
            {data.sales_overview.map((day) => (
              <li key={day.date} className="flex justify-between">
                <span>{day.date}</span>
                <span>{formatINR(day.total)}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-2xl border border-parchment bg-white p-5">
          <h2 className="font-display text-2xl font-semibold">Best-selling products</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {data.best_sellers.length === 0 ? <li className="text-ink-muted">Orders will appear here.</li> : null}
            {data.best_sellers.map((item) => (
              <li key={item.name} className="flex justify-between gap-4">
                <span>{item.name}</span>
                <span>{item.units} sold · {formatINR(item.revenue)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className="rounded-2xl border border-parchment bg-white p-5">
        <h2 className="font-display text-2xl font-semibold">Recent orders</h2>
        <ul className="mt-4 divide-y divide-parchment">
          {data.recent_orders.length === 0 ? <li className="py-3 text-sm text-ink-muted">No orders yet.</li> : null}
          {data.recent_orders.map((order) => (
            <li key={order.id} className="flex items-center justify-between gap-4 py-3 text-sm">
              <Link to={`/admin/orders/${order.id}`} className="font-semibold">
                {order.order_number}
              </Link>
              <span>{order.customer_name}</span>
              <span className="capitalize">{order.status}</span>
              <span>{formatINR(order.total)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
