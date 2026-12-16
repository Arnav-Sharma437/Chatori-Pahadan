"use client";

import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { useState, type FormEvent } from "react";
import { Container } from "@/components/ui/Container";
import { BRAND, FEATURED_CATEGORIES, NAV_ITEMS } from "@/lib/constants";
import { useStorefront } from "@/components/store/StorefrontProvider";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { settings, featuredCategories } = useStorefront();
  const footerLogo = settings?.footer_logo_url || settings?.logo_url || "";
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
    <footer className="mt-auto bg-forest text-ivory">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            {footerLogo ? (
              <div className="inline-block rounded-2xl bg-ivory px-4 py-2.5 shadow-sm">
                <Image
                  src={footerLogo}
                  alt={settings?.store_name || BRAND.name}
                  width={340}
                  height={128}
                  className="h-auto w-[170px] object-contain"
                />
              </div>
            ) : null}

            <p className="max-w-md text-sm leading-relaxed text-ivory/80">
              {BRAND.description}
            </p>

            <div className="space-y-2 text-xs text-ivory/75">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-mustard" aria-hidden="true" />
                {settings?.contact_address || "Palampur & Kangra Valley, Himachal Pradesh 176061"}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-mustard" aria-hidden="true" />
                {settings?.contact_email || BRAND.email}
              </p>
              {settings?.contact_phone ? (
                <p className="flex items-center gap-2">{settings.contact_phone}</p>
              ) : null}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-4">
            <div className="space-y-3">
              <h3 className="font-mono text-xs tracking-[0.2em] text-mustard-soft uppercase">
                Navigate
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-ivory/80 transition-colors hover:text-mustard-soft"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-xs tracking-[0.2em] text-mustard-soft uppercase">
                Collections
              </h3>
              <ul className="space-y-2.5 text-sm">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={category.href}
                      className="text-ivory/80 transition-colors hover:text-mustard-soft"
                    >
                      {category.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h3 className="font-mono text-xs tracking-[0.2em] text-mustard-soft uppercase">
              Harvest Dispatch
            </h3>
            <p className="text-sm leading-relaxed text-ivory/80">
              Early access to seasonal Lingri, Galgal, and Buransh batches.
            </p>

            {subscribed ? (
              <p className="rounded-xl border border-mustard/40 bg-mustard/15 px-4 py-3 text-xs text-mustard-soft">
                Thank you! You are on the Himachal harvest list.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  aria-label="Email address for harvest dispatch"
                  className="rounded-full border border-ivory/20 bg-ivory/10 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/50 focus:border-mustard focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-mustard px-5 py-2.5 text-xs font-semibold tracking-wider text-ink uppercase transition-colors hover:bg-mustard-soft"
                >
                  Join the Pantry
                </button>
              </form>
            )}

            <div className="pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-ivory/75 hover:text-mustard-soft"
              >
                @himswad.in
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/65 sm:flex-row sm:items-center">
          <p>&copy; 2026 {BRAND.name}. Handcrafted in Himachal Pradesh.</p>
          <p className="font-mono tracking-wider uppercase">
            100% Sun-Cured · No Synthetic Preservatives
          </p>
        </div>
      </Container>
    </footer>
  );
}
