import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminFetch } from "@/lib/adminApi";
import { formatINR } from "@/utils/format";

interface CustomerRow {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  orders_count?: number;
  orders_total?: number;
}

export function CustomersPage() {
  const [customers, setCustomers] = useState<CustomerRow[]>([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  function load(nextQuery = query) {
    const suffix = nextQuery ? `?q=${encodeURIComponent(nextQuery)}` : "";
    adminFetch<{ data: CustomerRow[] }>(`/admin/customers${suffix}`)
      .then((body) => setCustomers(body.data))
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load customers."));
  }

  useEffect(() => {
    load();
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
        <h1 className="mt-1 font-display font-semibold">Customers</h1>
      </div>
      <form onSubmit={onSearch} className="flex gap-3">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, email, or phone" className="min-w-64 flex-1 rounded-xl border border-parchment bg-white px-3 py-2" />
        <button type="submit" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ivory">Search</button>
      </form>
      {error ? <p className="text-chilli">{error}</p> : null}
      <div className="overflow-x-auto rounded-2xl border border-parchment bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-parchment text-xs tracking-wide text-ink-muted uppercase">
            <tr>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Orders</th>
              <th className="px-4 py-3">Spent</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id} className="border-b border-parchment/70">
                <td className="px-4 py-3">
                  <Link to={`/admin/customers/${customer.id}`} className="font-semibold">{customer.name}</Link>
                  <p className="text-ink-muted">{customer.email}</p>
                </td>
                <td className="px-4 py-3">{customer.phone || "—"}</td>
                <td className="px-4 py-3">{customer.orders_count ?? 0}</td>
                <td className="px-4 py-3">{formatINR(customer.orders_total ?? 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
