import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { BRAND, NAV_ITEMS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-parchment bg-cream/70">
      <Container className="py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-md space-y-2">
            <p className="font-display text-2xl font-semibold text-ink">
              {BRAND.name}
            </p>
            <p className="text-sm leading-relaxed text-ink-muted">
              {BRAND.description}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-6">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink-muted transition-colors hover:text-chilli"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-parchment pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>&copy; 2026 {BRAND.name}. Handcrafted in Himachal Pradesh.</p>
          <p className="font-mono tracking-wider uppercase">Small-Batch Mountain Pantry</p>
        </div>
      </Container>
    </footer>
  );
}
