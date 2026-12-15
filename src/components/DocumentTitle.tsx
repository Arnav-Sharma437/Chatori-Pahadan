import { useEffect } from "react";
import { BRAND } from "@/lib/constants";
import { useStorefront } from "@/components/store/StorefrontProvider";

export function DocumentTitle({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  const { settings } = useStorefront();
  const brand = settings?.store_name || BRAND.name;

  useEffect(() => {
    const branded = brand === BRAND.name ? title : title.replaceAll(BRAND.name, brand);
    document.title = branded.includes(brand) ? branded : `${branded} | ${brand}`;

    if (!description) return;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description, brand]);

  return null;
}
