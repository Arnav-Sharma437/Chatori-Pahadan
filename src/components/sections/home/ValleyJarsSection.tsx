import { Eye, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { QuickViewModal } from "@/components/shop/QuickViewModal";
import { Container } from "@/components/ui/Container";
import Image from "@/components/ui/AppImage";
import { useStorefront } from "@/components/store/StorefrontProvider";
import type { ShopProduct } from "@/data/shopCatalog";
import { fetchStoreProducts } from "@/lib/storeApi";
import { cn } from "@/lib/cn";
import { formatINR } from "@/utils/format";

const WISHLIST_STORAGE_KEY = "chatori-pahadan-wishlist-v1";

function cardImage(product: ShopProduct, slot: number, used: Set<string>) {
  const extras = product.gallery_images.filter((src) => src && src !== product.image_url);
  const order = [...extras, product.image_url];
  const start = order.length === 0 ? 0 : slot % order.length;
  for (let step = 0; step < order.length; step += 1) {
    const src = order[(start + step) % order.length];
    if (!used.has(src)) {
      used.add(src);
      return src;
    }
  }
  return product.image_url;
}

function JarCard({
  product,
  image,
  onQuickView,
}: {
  product: ShopProduct;
  image: string;
  onQuickView: (product: ShopProduct) => void;
}) {
  const [open, setOpen] = useState(false);
  const price = product.variants[0]?.price ?? product.price;
  const detail = product.weight || product.category;

  return (
    <article className="spotlight-card relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-cream">
      <Image
        src={image}
        alt={product.name}
        fill
        sizes="(max-width: 640px) 100vw, 33vw"
        className="object-cover"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/60 to-transparent" />
      <h3 className="absolute top-5 right-16 left-5 font-display text-2xl leading-none font-semibold tracking-wide text-ivory uppercase sm:text-[1.7rem]">
        {product.name}
      </h3>

      <div
        className="absolute right-4 bottom-4 z-10"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <div
          className={cn(
            "w-[min(18.5rem,calc(100vw-3.5rem))] rounded-[1.35rem] bg-ivory p-4 pr-[4.25rem] text-ink shadow-xl transition duration-300",
            open ? "relative opacity-100" : "pointer-events-none absolute right-0 bottom-0 opacity-0",
          )}
        >
          <p className="font-display text-lg leading-tight font-semibold">{product.name}</p>
          {detail ? <p className="mt-1 text-sm text-forest">{detail}</p> : null}
          <p className="mt-3 text-base font-semibold">{formatINR(price)}</p>
          <button
            type="button"
            aria-label={`Quick view ${product.name}`}
            onClick={() => onQuickView(product)}
            className="absolute right-3 bottom-3 grid h-11 w-11 place-items-center rounded-full bg-forest text-ivory transition-colors hover:bg-forest-muted"
          >
            <Eye className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-label={`Show ${product.name}`}
          onClick={() => setOpen((current) => !current)}
          className={cn(
            "grid h-11 w-11 place-items-center rounded-full bg-ivory text-forest shadow-md transition",
            open ? "pointer-events-none absolute right-3 bottom-3 opacity-0" : "relative",
          )}
        >
          <Plus className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export function ValleyJarsSection() {
  const { sections } = useStorefront();
  const section = sections.find((item) => item.key === "spotlight");
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const [quickView, setQuickView] = useState<ShopProduct | null>(null);
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved) as string[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    fetchStoreProducts().then((result) => {
      if (!result.ok) return;
      const featured = result.items.filter((product) => product.is_featured);
      const source = featured.length >= 3 ? featured : result.items;
      setProducts(source.slice(0, 3));
    });
  }, []);

  function toggleWishlist(productId: string) {
    setWishlistIds((current) => {
      const next = current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId];
      try {
        window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }

  if (products.length === 0) return null;

  const used = new Set<string>();
  const cards = products.map((product, index) => ({
    product,
    image: cardImage(product, index, used),
  }));

  return (
    <section className="bg-ivory py-14 sm:py-20">
      <Container className="space-y-8">
        <div className="max-w-xl space-y-2">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-[2.5rem]">
            {section?.title || "Three Jars from the Valley"}
          </h2>
          <p className="text-sm text-ink-muted sm:text-base">
            {section?.description || "Sun-cured, hand-packed, and ready for the table."}
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {cards.map(({ product, image }) => (
            <JarCard key={product.id} product={product} image={image} onQuickView={setQuickView} />
          ))}
        </div>
      </Container>
      <QuickViewModal
        key={quickView?.id ?? "closed"}
        product={quickView}
        isWishlisted={quickView ? wishlistIds.includes(quickView.id) : false}
        onToggleWishlist={toggleWishlist}
        onClose={() => setQuickView(null)}
      />
    </section>
  );
}
