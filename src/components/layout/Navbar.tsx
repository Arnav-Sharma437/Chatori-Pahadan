"use client";

import { Heart, Mail, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useCart } from "@/components/cart/CartContext";
import { Container } from "@/components/ui/Container";
import { BRAND, NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { totalItems, openCart } = useCart();

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/shop");
    }
    setMobileOpen(false);
  }

  return (
    <>
      {/* Non-sticky Top Announcement Bar (scrolls away on scroll down) */}
      <div className="bg-[#C55B82] text-ivory">
        <Container className="flex h-9 items-center justify-between text-xs font-medium">
          <a
            href={`mailto:${BRAND.email}`}
            className="hidden items-center gap-1.5 text-ivory/95 transition-opacity hover:opacity-80 sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{BRAND.email}</span>
          </a>

          <p className="mx-auto text-center text-[11px] font-medium tracking-wide sm:mx-0 sm:text-xs">
            Free Shipping on Orders Above Rs. 999
          </p>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="HimSwad on Instagram"
            className="hidden items-center text-ivory/95 transition-opacity hover:opacity-80 sm:inline-flex"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </Container>
      </div>

      {/* Sticky Glassmorphism Menu Header */}
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-ivory/75 shadow-[0_4px_24px_rgba(28,24,21,0.06)] backdrop-blur-2xl supports-[backdrop-filter]:bg-ivory/65">

      {/* Main Navigation Row */}
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-18">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src="/images/himswad-logo.jpg"
            alt={BRAND.name}
            width={165}
            height={52}
            priority
            className="h-10 w-auto object-contain mix-blend-multiply sm:h-12"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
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
                  isActive ? "text-chilli" : "text-ink hover:text-chilli"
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

        {/* Right: Search Pill + Account / Wishlist / Cart Icons */}
        <div className="flex items-center gap-3 sm:gap-4">
          <form
            onSubmit={handleSearchSubmit}
            className="relative hidden items-center md:flex"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search our store"
              aria-label="Search our store"
              className="h-9 w-48 rounded-full border border-parchment bg-ivory/90 pr-9 pl-4 text-xs text-ink placeholder:text-ink-muted focus:w-56 focus:border-forest focus:outline-none transition-all lg:w-56 lg:focus:w-64"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-3 text-ink-muted hover:text-chilli"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <Link
            href="/contact"
            aria-label="Account & Inquiries"
            className="hidden text-ink transition-colors hover:text-chilli sm:inline-flex"
          >
            <User className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
          </Link>

          <Link
            href="/shop"
            aria-label="Browse Wishlist & Shop"
            className="relative inline-flex text-ink transition-colors hover:text-chilli"
          >
            <Heart className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart with ${totalItems} items`}
            className="relative inline-flex items-center text-ink transition-colors hover:text-chilli"
          >
            <ShoppingBag className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
            <span className="absolute -top-1.5 -right-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-forest px-1 text-[10px] font-bold text-ivory">
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-parchment text-ink transition-colors hover:bg-cream lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </Container>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-t border-parchment bg-ivory/95 backdrop-blur-xl lg:hidden">
          <Container className="flex flex-col gap-3 py-4">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center md:hidden">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search our store"
                aria-label="Search our store"
                className="h-10 w-full rounded-full border border-parchment bg-cream/40 pr-10 pl-4 text-sm text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="absolute right-3.5 text-ink-muted hover:text-chilli"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            <div className="flex flex-col gap-1">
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
            </div>
          </Container>
        </div>
      ) : null}
    </header>
    </>
  );
}
