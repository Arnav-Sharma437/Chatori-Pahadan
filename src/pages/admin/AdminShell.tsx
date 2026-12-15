import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { adminFetch, adminToken, clearAdminToken } from "@/lib/adminApi";

const links = [
  ["Dashboard", "/admin"],
  ["Products", "/admin/products"],
  ["Categories", "/admin/categories"],
  ["Orders", "/admin/orders"],
  ["Customers", "/admin/customers"],
  ["Discounts & Coupons", "/admin/coupons"],
  ["Banners", "/admin/banners"],
  ["Homepage Sections", "/admin/homepage"],
  ["Store Branding", "/admin/branding"],
  ["Store Settings", "/admin/settings"],
] as const;

export function AdminShell() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [name, setName] = useState("Admin");
  const [open, setOpen] = useState(false);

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
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-[260px_1fr]">
        <aside className="border-b border-parchment bg-white lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:border-r lg:border-b-0">
          <div className="flex items-center justify-between gap-3 p-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-chilli uppercase">HimSwad</p>
              <p className="mt-1 font-display text-2xl font-semibold">Store admin</p>
              <p className="mt-1 text-sm text-ink-muted">{name}</p>
            </div>
            <button type="button" className="rounded-full border border-parchment px-3 py-2 text-sm font-semibold lg:hidden" onClick={() => setOpen((current) => !current)}>
              {open ? "Close" : "Menu"}
            </button>
          </div>
          <nav className={`${open ? "block" : "hidden"} space-y-1 px-3 pb-6 lg:block`}>
            {links.map(([label, href]) => (
              <NavLink
                key={href}
                to={href}
                end={href === "/admin"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-3 py-2.5 text-sm font-medium ${isActive ? "bg-ink text-ivory" : "text-ink hover:bg-cream"}`
                }
              >
                {label}
              </NavLink>
            ))}
            <button type="button" onClick={logout} className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-chilli hover:bg-cream">
              Logout
            </button>
            <a href="/dev/himswad/" className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-cream">
              View Store
            </a>
          </nav>
        </aside>
        <main className="p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
