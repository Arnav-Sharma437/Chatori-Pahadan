"use client";

import { ArrowRight, ArrowUpRight, Leaf, Mail, MapPin, Phone } from "lucide-react";
import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { useState, type FormEvent } from "react";
import { Container } from "@/components/ui/Container";
import { BRAND, FEATURED_CATEGORIES, NAV_ITEMS } from "@/lib/constants";
import { useStorefront } from "@/components/store/StorefrontProvider";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M23 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C19.2 5.4 12 5.4 12 5.4s-7.2 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 9 1 12.2 1 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM9.8 15.5v-6.6l6.2 3.3-6.2 3.3z" />
      </svg>
    ),
  },
] as const;

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { settings, featuredCategories } = useStorefront();
  const footerLogo = settings?.footer_logo_url || settings?.logo_url || "";
  const storeName = settings?.store_name || BRAND.name;
  const categories = featuredCategories.length > 0
    ? featuredCategories.map((category) => ({
        slug: category.slug,
        title: category.name,
        href: `/shop?category=${encodeURIComponent(category.slug)}`,
      }))
    : FEATURED_CATEGORIES.map((category) => ({
        slug: category.slug,
        title: category.title,
        href: `/categories#${category.slug}`,
      }));

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="relative mt-auto overflow-hidden bg-[#0c6e68] text-white">
      <Image
        src="/images/footer-mountains.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-bottom select-none"
        aria-hidden="true"
      />

      <Container className="relative py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-5 lg:col-span-4">
            {footerLogo ? (
              <div className="inline-block rounded-2xl bg-white px-3 py-2 shadow-sm">
                <Image
                  src={footerLogo}
                  alt={storeName}
                  width={340}
                  height={128}
                  className="h-auto w-[148px] object-contain"
                />
              </div>
            ) : null}

            <p className="max-w-xs text-sm leading-relaxed text-white">
              {BRAND.description}
            </p>

            <div className="space-y-2.5 text-sm text-white">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mustard" aria-hidden="true" />
                <span>{settings?.contact_address || "Dharamshala & Kangra Valley, Himachal Pradesh 176061"}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-mustard" aria-hidden="true" />
                <a href={`mailto:${settings?.contact_email || BRAND.email}`} className="hover:text-mustard">
                  {settings?.contact_email || BRAND.email}
                </a>
              </p>
              {settings?.contact_phone ? (
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-mustard" aria-hidden="true" />
                  <a href={`tel:${settings.contact_phone.replace(/\s/g, "")}`} className="hover:text-mustard">
                    {settings.contact_phone}
                  </a>
                </p>
              ) : null}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold tracking-[0.16em] text-mustard uppercase">
                Navigate
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-mustard"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold tracking-[0.16em] text-mustard uppercase">
                Collections
              </h3>
              <ul className="space-y-2.5 text-sm">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={category.href}
                      className="text-white transition-colors hover:text-mustard"
                    >
                      {category.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h3 className="text-sm font-semibold tracking-[0.16em] text-mustard uppercase">
              Harvest Dispatch
            </h3>
            <p className="text-sm leading-relaxed text-white">
              Early access to seasonal Lingri, Galgal, and Buransh batches.
            </p>

            {subscribed ? (
              <p className="rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white">
                Thank you. You are on the harvest list.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-white" aria-hidden="true" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Your email address"
                    aria-label="Email address for harvest dispatch"
                    className="h-11 w-full rounded-full border border-white/45 bg-transparent pr-4 pl-11 text-sm text-white placeholder:text-white/75 focus:border-white focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-mustard px-5 text-sm font-semibold tracking-wide text-ink uppercase transition-colors hover:bg-mustard-soft"
                >
                  Join the Pantry
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}

            <div className="flex items-center gap-3 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/80 text-white transition-colors hover:border-mustard hover:text-mustard"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/25 pt-5 text-xs text-white sm:flex-row sm:items-center">
          <p>
            &copy; 2026 <span className="font-semibold">{storeName}</span>. Handcrafted in Himachal Pradesh.
          </p>
          <p className="inline-flex items-center gap-2 font-semibold tracking-wide text-mustard uppercase">
            <Leaf className="h-4 w-4" aria-hidden="true" />
            100% Sun-Cured • No Synthetic Preservatives
          </p>
        </div>
      </Container>
    </footer>
  );
}
