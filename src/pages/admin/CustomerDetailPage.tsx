import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { adminFetch } from "@/lib/adminApi";
import { formatINR } from "@/utils/format";

interface CustomerDetail {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  orders_count?: number;
  orders_total?: number;
  addresses?: Array<{
    id: number;
    line1: string;
    line2: string | null;
    city: string;
    state: string;
    postal_code: string;
  }>;
  orders?: Array<{ id: number; order_number: string; status: string; total: number }>;
}

export function CustomerDetailPage() {
  const { id } = useParams();
  const [customer, setCustomer] = useState<CustomerDetail | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    adminFetch<{ data: CustomerDetail }>(`/admin/customers/${id}`)
      .then((body) => setCustomer(body.data))
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load the customer."));
  }, [id]);

  if (error) return <p className="text-chilli">{error}</p>;
  if (!customer) return <p className="text-ink-muted">Loading customer…</p>;

  return (
    <div className="space-y-6">
      <Link to="/admin/customers" className="text-sm font-semibold text-ink-muted">Back to customers</Link>
      <h1 className="font-display text-4xl font-semibold">{customer.name}</h1>
      <section className="rounded-2xl border border-parchment bg-white p-5 text-sm">
        <p>{customer.email}</p>
        <p>{customer.phone || "No phone"}</p>
        <p className="mt-2">{customer.orders_count ?? 0} orders · {formatINR(customer.orders_total ?? 0)}</p>
      </section>
      <section className="rounded-2xl border border-parchment bg-white p-5">
        <h2 className="font-display text-2xl font-semibold">Addresses</h2>
        <ul className="mt-3 space-y-3 text-sm">
          {customer.addresses?.length ? customer.addresses.map((address) => (
            <li key={address.id}>
              {address.line1}{address.line2 ? `, ${address.line2}` : ""}, {address.city}, {address.state} {address.postal_code}
            </li>
          )) : <li className="text-ink-muted">No saved addresses.</li>}
        </ul>
      </section>
      <section className="rounded-2xl border border-parchment bg-white p-5">
        <h2 className="font-display text-2xl font-semibold">Orders</h2>
        <ul className="mt-3 divide-y divide-parchment text-sm">
          {customer.orders?.map((order) => (
            <li key={order.id} className="flex justify-between py-2">
              <Link to={`/admin/orders/${order.id}`} className="font-semibold">{order.order_number}</Link>
              <span className="capitalize">{order.status}</span>
              <span>{formatINR(order.total)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
