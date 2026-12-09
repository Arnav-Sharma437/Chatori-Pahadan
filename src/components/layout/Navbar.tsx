"use client";

import { Menu, Mountain, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { Container } from "@/components/ui/Container";
import { BRAND, NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-ivory/65 shadow-[0_4px_24px_rgba(28,24,21,0.06)] backdrop-blur-2xl supports-[backdrop-filter]:bg-ivory/60">
      <div className="border-b border-parchment/70 bg-forest px-4 py-1.5 text-center text-[11px] font-medium tracking-[0.16em] text-ivory uppercase">
        Sun-cured in Himachal · Free Pan-India Shipping Above ₹999 · Use Code{" "}
        <span className="text-mustard-soft">PAHADI10</span>
      </div>

      <Container className="flex h-16 items-center justify-between sm:h-18">
        <Link
          href="/"
          className="group flex items-center gap-3 text-ink"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-chilli/20 bg-chilli text-ivory shadow-xs transition-transform duration-300 group-hover:scale-105">
            <Mountain className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-2xl leading-none font-semibold tracking-tight">
              {BRAND.name}
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-forest uppercase">
              Small-Batch Himachal Pantry
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-sm font-medium tracking-wide transition-colors",
                  isActive ? "text-chilli" : "text-ink-muted hover:text-ink"
                )}
              >
                {item.label}
                {isActive ? (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-chilli" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart with ${totalItems} items`}
            className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-cream/70 px-3.5 py-2 text-xs font-semibold tracking-wider text-ink uppercase transition-colors hover:border-chilli hover:bg-chilli hover:text-ivory"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-mustard px-1.5 font-mono text-[11px] font-bold text-ink">
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-parchment text-ink transition-colors hover:bg-cream md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {mobileOpen ? (
        <div className="border-t border-parchment bg-ivory md:hidden">
          <Container className="flex flex-col gap-1.5 py-4">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-cream text-chilli"
                      : "text-ink-muted hover:bg-cream/60 hover:text-ink"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </Container>
        </div>
      ) : null}
    </header>
  );
}
