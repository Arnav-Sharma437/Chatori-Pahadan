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

  if (variant === "hero") {
    return (
      <div className="px-3 py-6 sm:px-5 sm:py-8 lg:px-8">
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
            <h2 className="font-display text-[2rem] leading-[0.95] font-semibold tracking-tight text-ink uppercase sm:text-5xl lg:text-[3.35rem]">
              From the hills
              <br />
              to your table
            </h2>
            <p className="max-w-xs text-sm leading-relaxed font-normal text-ink sm:pt-1 sm:text-right">
              Small-batch pickles, chutneys, and spices, sun-cured in the valley and sent to your kitchen.
            </p>
          </div>
          <div className="relative">
            <div className="hero-frame overflow-hidden rounded-[1.75rem]">
              <Image
                key={`${current.id}-desktop`}
                src={current.desktop_image}
                alt={current.heading || "HimSwad"}
                width={2172}
                height={724}
                priority
                className="hidden h-auto w-full sm:block"
              />
              <Image
                key={`${current.id}-mobile`}
                src={current.mobile_image || current.desktop_image}
                alt={current.heading || "HimSwad"}
                width={2172}
                height={724}
                priority
                className="h-auto w-full sm:hidden"
              />
            </div>
            <div
              className="pointer-events-none absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
              role="img"
              aria-label="Sidhe Pahad se aapke ghar tak"
            >
              <div className="hero-spin grid h-32 w-32 place-items-center rounded-full bg-ivory shadow-md sm:h-40 sm:w-40">
                <svg viewBox="0 0 200 200" className="h-[94%] w-[94%]" aria-hidden="true">
                  <defs>
                    <path
                      id="hero-tagline"
                      d="M100,100 m0,-78 a78,78 0 1,1 0,156 a78,78 0 1,1 0,-156"
                    />
                  </defs>
                  <text fill="#1D1D1D" fontSize="12.5" fontFamily="ZT Hakimi, sans-serif">
                    <textPath href="#hero-tagline" textLength="490" lengthAdjust="spacing">
                      SIDHE PAHAD SE · AAPKE GHAR TAK ·
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
