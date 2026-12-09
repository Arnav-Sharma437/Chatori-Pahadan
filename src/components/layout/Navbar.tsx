"use client";

import { Menu, Mountain, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { BRAND, NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-parchment bg-ivory/90 backdrop-blur-md">
      <Container className="flex h-18 items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-ink"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-ivory transition-colors group-hover:bg-chilli">
            <Mountain className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-xl leading-none font-semibold tracking-tight">
              {BRAND.name}
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
              Himachal Pantry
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
                  isActive
                    ? "text-chilli"
                    : "text-ink-muted hover:text-ink"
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

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-parchment text-ink transition-colors hover:bg-cream md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {mobileOpen ? (
        <div className="border-t border-parchment bg-ivory md:hidden">
          <Container className="flex flex-col gap-2 py-4">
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
