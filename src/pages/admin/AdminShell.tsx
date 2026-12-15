import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { adminFetch, adminToken, clearAdminToken } from "@/lib/adminApi";

const links = [
  ["Dashboard", "/admin"],
  ["Products", "/admin/products"],
  ["Categories", "/admin/categories"],
  ["Orders", "/admin/orders"],
  ["Customers", "/admin/customers"],
  ["Coupons", "/admin/coupons"],
  ["Banners", "/admin/banners"],
  ["Homepage", "/admin/homepage"],
  ["Settings", "/admin/settings"],
] as const;

export function AdminShell() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [name, setName] = useState("Admin");

  useEffect(() => {
    if (!adminToken()) {
      navigate("/admin/login");
      return;
    }

    adminFetch<{ data: { name: string } }>("/admin/me")
      .then((body) => {
        setName(body.data.name);
        setReady(true);
      })
      .catch(() => navigate("/admin/login"));
  }, [navigate]);

  async function logout() {
    try {
      await adminFetch("/admin/logout", { method: "POST" });
    } finally {
      clearAdminToken();
      navigate("/admin/login");
    }
  }

  if (!ready) {
    return <main className="grid min-h-screen place-items-center bg-ivory text-ink-muted">Opening admin…</main>;
  }

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <div className="mx-auto grid min-h-screen max-w-7xl md:grid-cols-[220px_1fr]">
        <aside className="border-b border-parchment bg-white p-5 md:border-r md:border-b-0">
          <p className="text-xs font-semibold tracking-[0.18em] text-chilli uppercase">HimSwad</p>
          <p className="mt-1 font-display text-2xl font-semibold">Admin</p>
          <p className="mt-1 text-sm text-ink-muted">{name}</p>
          <nav className="mt-6 flex flex-wrap gap-2 md:flex-col">
            {links.map(([label, href]) => (
              <NavLink
                key={href}
                to={href}
                end={href === "/admin"}
                className={({ isActive }) =>
                  `rounded-full px-3 py-2 text-sm font-medium ${isActive ? "bg-ink text-ivory" : "text-ink hover:bg-cream"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <button type="button" onClick={logout} className="mt-6 text-sm font-semibold text-chilli">
            Log out
          </button>
          <a href="/dev/himswad/" className="mt-3 block text-sm text-ink-muted">
            View store
          </a>
        </aside>
        <main className="p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
