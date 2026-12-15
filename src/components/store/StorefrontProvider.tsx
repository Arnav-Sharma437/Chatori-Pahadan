import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  fetchStorefront,
  type FeaturedCategory,
  type PublicSettings,
  type StoreBanner,
  type StoreOffer,
  type StoreSection,
} from "@/lib/storefront";

interface StorefrontValue {
  loaded: boolean;
  settings: PublicSettings | null;
  banners: StoreBanner[];
  sections: StoreSection[];
  featuredCategories: FeaturedCategory[];
  offer: StoreOffer | null;
}

const StorefrontContext = createContext<StorefrontValue>({
  loaded: false,
  settings: null,
  banners: [],
  sections: [],
  featuredCategories: [],
  offer: null,
});

export function StorefrontProvider({ children }: { children: ReactNode }) {
  const [value, setValue] = useState<StorefrontValue>({
    loaded: false,
    settings: null,
    banners: [],
    sections: [],
    featuredCategories: [],
    offer: null,
  });

  useEffect(() => {
    fetchStorefront().then((content) => {
      if (!content) {
        setValue((current) => ({ ...current, loaded: true }));
        return;
      }
      setValue({
        loaded: true,
        settings: content.settings,
        banners: content.banners,
        sections: content.sections,
        featuredCategories: content.featured_categories,
        offer: content.offer,
      });
    });
  }, []);

  useEffect(() => {
    const href = value.settings?.favicon_url;
    if (!href) return;
    let icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.appendChild(icon);
    }
    icon.href = href;
  }, [value.settings?.favicon_url]);

  const memo = useMemo(() => value, [value]);

  return <StorefrontContext.Provider value={memo}>{children}</StorefrontContext.Provider>;
}

export function useStorefront(): StorefrontValue {
  return useContext(StorefrontContext);
}

export function useSectionVisible(key: string): boolean {
  const { loaded, sections } = useStorefront();
  if (!loaded || sections.length === 0) return true;
  const section = sections.find((item) => item.key === key);
  return section ? section.is_visible : true;
}

export function usePlacementBanners(placement: StoreBanner["placement"]): StoreBanner[] | null {
  const { loaded, banners } = useStorefront();
  if (!loaded) return null;
  return banners.filter((banner) => banner.placement === placement);
}
