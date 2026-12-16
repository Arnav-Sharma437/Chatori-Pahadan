import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  ExternalLink,
  Image,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Palette,
  PanelsTopLeft,
  Settings,
  ShoppingBag,
  Tags,
  TicketPercent,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { adminFetch, adminToken, clearAdminToken } from "@/lib/adminApi";

const groups: Array<{
  label: string;
  items: Array<{ label: string; href: string; icon: LucideIcon; end?: boolean }>;
}> = [
  {
    label: "Overview",
    items: [{ label: "Dashboard", href: "/admin", icon: LayoutDashboard, end: true }],
  },
  {
    label: "Catalog",
    items: [
      { label: "Products", href: "/admin/products", icon: Package },
      { label: "Categories", href: "/admin/categories", icon: Tags },
    ],
  },
  {
    label: "Sales",
    items: [
      { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
      { label: "Customers", href: "/admin/customers", icon: Users },
      { label: "Discounts & Coupons", href: "/admin/coupons", icon: TicketPercent },
    ],
  },
  {
    label: "Storefront",
    items: [
      { label: "Banners", href: "/admin/banners", icon: Image },
      { label: "Homepage Sections", href: "/admin/homepage", icon: PanelsTopLeft },
      { label: "Store Branding", href: "/admin/branding", icon: Palette },
    ],
  },
  {
    label: "Preferences",
    items: [{ label: "Store Settings", href: "/admin/settings", icon: Settings }],
  },
];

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
    return (
      <main className="grid min-h-screen place-items-center bg-[#f4f1eb] text-ink-muted">
        Opening the store admin…
      </main>
    );
  }

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="admin-app min-h-screen bg-[#f3f0ea] text-ink">
      {open ? (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-30 bg-ink/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col bg-[#1c1714] text-[#f6f1ea] transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 pt-5 pb-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#008F86] font-display text-lg font-semibold text-white">
              H
            </span>
            <div>
              <p className="font-display text-lg leading-none font-semibold">HimSwad</p>
              <p className="mt-1 text-[11px] tracking-[0.16em] text-[#cbbfb2] uppercase">Store admin</p>
            </div>
          </div>
          <button type="button" className="rounded-lg p-1 text-[#cbbfb2] lg:hidden" onClick={() => setOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="px-3 pb-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#8d8074] uppercase">
                {group.label}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      end={item.end}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] font-medium transition ${
                          isActive
                            ? "bg-white/12 text-white shadow-[inset_3px_0_0_#e7b15a]"
                            : "text-[#d9cfc4] hover:bg-white/6 hover:text-white"
                        }`
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0 opacity-80" />
                      {item.label}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
        <div className="border-t border-white/10 p-3">
          <div className="flex items-center gap-3 rounded-xl px-2 py-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#3a312b] text-xs font-semibold">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{name}</p>
              <p className="text-[11px] text-[#a8988a]">Staff</p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#f0c7c1] hover:bg-white/6"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      <div className="lg:pl-[260px]">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[#e6dfd4] bg-[#f3f0ea]/90 px-4 py-3 backdrop-blur sm:px-8">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border border-[#e0d8cc] bg-white px-3 py-2 text-sm font-medium lg:hidden"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-4 w-4" />
            Menu
          </button>
          <p className="hidden text-sm text-ink-muted lg:block">Manage the live HimSwad store</p>
          <a
            href={import.meta.env.BASE_URL || "/"}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-ink shadow-[0_1px_2px_rgba(28,22,18,0.06)] ring-1 ring-[#e6dfd4] hover:bg-[#faf7f2]"
          >
            View Store
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </header>
        <main className="px-4 py-6 sm:px-8 sm:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
