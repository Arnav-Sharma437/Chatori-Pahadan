"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Mail,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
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
  const [offersOpen, setOffersOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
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
      {/* Non-sticky Top Announcement Bar (HimSwad Pine Green matching logo leaves) */}
      <div className="bg-forest text-ivory">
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
              className="h-10 w-auto object-contain mix-blend-multiply sm:h-11"
            />
          </Link>

          {/* Desktop Navigation: Home, About, Shop, Super Save Offers, Best Seller Combo, Blog, Contact */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 xl:flex xl:gap-6"
          >
            <Link
              href="/"
              className={cn(
                "text-sm font-medium transition-colors",
                pathname === "/" ? "text-chilli" : "text-ink hover:text-chilli"
              )}
            >
              Home
            </Link>

            <Link
              href="/#our-story"
              className="text-sm font-medium text-ink transition-colors hover:text-chilli"
            >
              About
            </Link>

            <Link
              href="/shop"
              className={cn(
                "text-sm font-medium transition-colors",
                pathname.startsWith("/shop")
                  ? "text-chilli"
                  : "text-ink hover:text-chilli"
              )}
            >
              Shop
            </Link>

            {/* Super Save Offers Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOffersOpen(true)}
              onMouseLeave={() => setOffersOpen(false)}
            >
              <button
                type="button"
                onClick={() => setOffersOpen((p) => !p)}
                aria-expanded={offersOpen}
                className={cn(
                  "inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors",
                  offersOpen ? "text-[#9E6B16]" : "text-ink hover:text-[#9E6B16]"
                )}
              >
                <span>Super Save Offers</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    offersOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {offersOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 z-50 w-[520px] rounded-2xl border border-parchment bg-white p-5 shadow-2xl"
                  >
                    <div className="grid grid-cols-12 gap-5">
                      <div className="col-span-7 flex flex-col justify-between space-y-3">
                        <Link
                          href="/#combo-box"
                          onClick={() => setOffersOpen(false)}
                          className="flex items-center justify-between gap-3 rounded-xl p-2 transition-colors hover:bg-cream/60"
                        >
                          <div>
                            <p className="text-sm font-semibold text-ink">
                              Build Any 3-Jar Combo
                            </p>
                            <p className="text-xs text-ink-muted">
                              Save 10% on curated mountain jars
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-[#9E6B16]">
                            10% OFF
                          </span>
                        </Link>

                        <Link
                          href="/shop"
                          onClick={() => setOffersOpen(false)}
                          className="flex items-center justify-between gap-3 rounded-xl p-2 transition-colors hover:bg-cream/60"
                        >
                          <div>
                            <p className="text-sm font-semibold text-ink">
                              Code: PAHADI10 + Free Shipping
                            </p>
                            <p className="text-xs text-ink-muted">
                              Free pan-India delivery above ₹999
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-[#9E6B16]">
                            FREE SHIP
                          </span>
                        </Link>

                        <Link
                          href="/shop"
                          onClick={() => setOffersOpen(false)}
                          className="inline-flex items-center justify-between border-t border-parchment px-2 pt-3 text-xs font-semibold text-[#9E6B16] hover:underline"
                        >
                          <span>View All Offers</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>

                      <div className="col-span-5">
                        <div className="relative h-full min-h-[150px] overflow-hidden rounded-xl border border-parchment">
                          <Image
                            src="/images/hero-himalayan-pantry.jpg"
                            alt="HimSwad Super Save Offers"
                            fill
                            sizes="210px"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <Link
              href="/#combo-box"
              className="text-sm font-medium text-ink transition-colors hover:text-chilli"
            >
              Best Seller Combo
            </Link>

            <Link
              href="/blog"
              className={cn(
                "text-sm font-medium transition-colors",
                pathname.startsWith("/blog")
                  ? "text-chilli"
                  : "text-ink hover:text-chilli"
              )}
            >
              Blog
            </Link>

            {/* Contact Us Pill + Popover (matching reference) */}
            <div
              className="relative"
              onMouseEnter={() => setContactOpen(true)}
              onMouseLeave={() => setContactOpen(false)}
            >
              <Link
                href="/contact"
                onClick={() => setContactOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-full bg-mustard px-4 py-1.5 text-sm font-semibold text-ink shadow-xs transition-colors hover:bg-chilli hover:text-ivory"
              >
                <span>Contact Us</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    contactOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </Link>

              <AnimatePresence>
                {contactOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full right-0 z-50 mt-1.5 w-72 rounded-2xl border border-parchment bg-white p-5 shadow-2xl"
                  >
                    <div className="space-y-3 text-sm">
                      <p className="text-ink-muted">
                        Email:{" "}
                        <a
                          href={`mailto:${BRAND.email}`}
                          className="font-medium text-ink hover:text-chilli"
                        >
                          {BRAND.email}
                        </a>
                      </p>

                      <div className="border-t border-parchment pt-3">
                        <p className="font-semibold text-ink">
                          WhatsApp Support
                        </p>
                        <p className="text-xs text-ink-muted">
                          (10:00 AM to 6:00 PM)
                        </p>
                        <a
                          href="tel:+919800000000"
                          className="mt-2 inline-flex items-center gap-2 font-semibold text-[#9E6B16] hover:underline"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#C55B82]" aria-hidden="true" />
                          +91 98000 00000
                        </a>
                      </div>

                      <div className="border-t border-parchment pt-2.5">
                        <Link
                          href="/contact"
                          onClick={() => setContactOpen(false)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-chilli hover:underline"
                        >
                          Open Contact Page
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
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
                className="h-9 w-44 rounded-full border border-parchment bg-ivory/90 pr-9 pl-4 text-xs text-ink transition-all placeholder:text-ink-muted focus:w-52 focus:border-forest focus:outline-none lg:w-52 lg:focus:w-60"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-parchment text-ink transition-colors hover:bg-cream xl:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </Container>

        {/* Mobile Drawer */}
        {mobileOpen ? (
          <div className="border-t border-parchment bg-ivory/95 backdrop-blur-xl xl:hidden">
            <Container className="flex flex-col gap-3 py-4">
              <form
                onSubmit={handleSearchSubmit}
                className="relative flex items-center md:hidden"
              >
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
                      key={item.label}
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
