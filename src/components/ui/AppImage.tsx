import type { ImgHTMLAttributes } from "react";
import { assetUrl } from "@/lib/assetUrl";
import { cn } from "@/lib/cn";

type AppImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "width" | "height"> & {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
};

export default function AppImage({
  src,
  alt,
  fill = false,
  width,
  height,
  sizes: _sizes,
  priority = false,
  className,
  ...props
}: AppImageProps) {
  return (
    <img
      src={assetUrl(src)}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn(fill && "absolute inset-0 h-full w-full", className)}
      {...props}
    />
  );
}
