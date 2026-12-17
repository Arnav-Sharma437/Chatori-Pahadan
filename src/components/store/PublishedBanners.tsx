import { useEffect, useState } from "react";
import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import type { StoreBanner } from "@/lib/storefront";
import { cn } from "@/lib/cn";

export function PublishedBanners({
  banners,
  variant,
}: {
  banners: StoreBanner[];
  variant: "hero" | "campaign";
}) {
  const [index, setIndex] = useState(0);
  const many = banners.length > 1;
  const current = banners[index] ?? banners[0];

  useEffect(() => {
    if (!many) return;
    const timer = window.setInterval(() => {
      setIndex((currentIndex) => (currentIndex + 1) % banners.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [banners.length, many]);

  if (!current) return null;

  const image = (
    <>
      <Image
        src={current.desktop_image}
        alt={current.heading || "HimSwad"}
        width={1774}
        height={887}
        priority={variant === "hero"}
        className="hidden h-auto w-full sm:block"
      />
      <Image
        src={current.mobile_image || current.desktop_image}
        alt={current.heading || "HimSwad"}
        width={1774}
        height={887}
        priority={variant === "hero"}
        className="h-auto w-full sm:hidden"
      />
    </>
  );

  const frame = current.cta_link ? (
    <Link href={current.cta_link} className="relative block w-full">
      {image}
    </Link>
  ) : (
    <div className="relative w-full">{image}</div>
  );

  return (
    <div className={cn("relative", variant === "campaign" && "overflow-hidden rounded-2xl bg-cream ring-1 ring-ink/10")}>
      {variant === "hero" ? <div className="relative w-full">{frame}</div> : frame}
      {current.heading || current.description || current.cta_text ? (
        <div className={cn("space-y-2 bg-ivory/95 p-5 text-ink", variant === "hero" && "absolute inset-x-0 bottom-0")}>
          {current.heading ? <p className="font-display text-3xl font-semibold">{current.heading}</p> : null}
          {current.subtitle ? <p className="text-sm font-medium text-ink">{current.subtitle}</p> : null}
          {current.description ? <p className="max-w-xl text-sm text-ink-muted">{current.description}</p> : null}
          {current.cta_text ? <p className="text-xs font-semibold tracking-[0.16em] text-chilli uppercase">{current.cta_text}</p> : null}
        </div>
      ) : null}
      {many ? (
        <div className="absolute right-4 bottom-4 flex gap-2">
          {banners.map((banner, bannerIndex) => (
            <button
              key={banner.id}
              type="button"
              aria-label={`Show banner ${bannerIndex + 1}`}
              onClick={() => setIndex(bannerIndex)}
              className={cn("h-2.5 w-2.5 rounded-full", bannerIndex === index ? "bg-ivory" : "bg-ivory/50")}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
