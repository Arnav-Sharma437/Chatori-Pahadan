import { cn } from "@/lib/cn";

type BackdropVariant = "peaks" | "botanical" | "dark-botanical";

interface HimalayanBackdropProps {
  variant?: BackdropVariant;
  className?: string;
}

/**
 * Creative Himachali background layer combining layered mountain ridge
 * illustrations, botanical spice line-art, and warm ambient radial washes.
 */
export function HimalayanBackdrop({
  variant = "peaks",
  className,
}: HimalayanBackdropProps) {
  if (variant === "dark-botanical") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 overflow-hidden select-none",
          className
        )}
      >
        {/* Warm glow washes on dark/chilli surfaces */}
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-mustard/20 blur-3xl" />
        <div className="absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-forest/35 blur-3xl" />

        {/* Subtle botanical & mountain line-art watermark */}
        <svg
          viewBox="0 0 1200 600"
          fill="none"
          className="absolute inset-0 h-full w-full opacity-[0.11]"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Mountain ridge outline */}
          <path
            d="M0 480 L190 300 L350 410 L590 190 L820 390 L1020 230 L1200 370"
            stroke="#F5E3B3"
            strokeWidth="2.5"
            strokeDasharray="8 8"
          />
          {/* Sunburst circles */}
          <circle cx="960" cy="140" r="78" stroke="#F5E3B3" strokeWidth="1.5" />
          <circle cx="960" cy="140" r="108" stroke="#F5E3B3" strokeWidth="1" strokeDasharray="5 7" />
          {/* Botanical branch left */}
          <path
            d="M90 110 C130 160 140 230 120 310 M122 175 C155 160 185 168 195 190 C165 202 138 196 122 175 Z M128 235 C95 220 70 230 62 252 C92 262 115 255 128 235 Z"
            stroke="#FAF6EE"
            strokeWidth="2"
          />
          {/* Spice star motif */}
          <path
            d="M240 130 L248 152 L270 160 L248 168 L240 190 L232 168 L210 160 L232 152 Z"
            stroke="#F5E3B3"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  if (variant === "botanical") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "bg-pahadi-pattern pointer-events-none absolute inset-0 overflow-hidden select-none",
          className
        )}
      >
        <div className="absolute top-0 right-10 h-80 w-80 rounded-full bg-mustard-soft/55 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-forest/10 blur-3xl" />

        <svg
          viewBox="0 0 1200 600"
          fill="none"
          className="absolute inset-0 h-full w-full opacity-[0.14]"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Topographic contour rings */}
          <ellipse cx="180" cy="150" rx="140" ry="70" stroke="#223F2B" strokeWidth="1.5" />
          <ellipse cx="180" cy="150" rx="190" ry="105" stroke="#223F2B" strokeWidth="1" strokeDasharray="6 6" />
          <ellipse cx="1040" cy="450" rx="170" ry="90" stroke="#9E1F1B" strokeWidth="1.5" />
          <ellipse cx="1040" cy="450" rx="220" ry="130" stroke="#D49622" strokeWidth="1.2" strokeDasharray="4 8" />
          {/* Stylized chilli & leaf line-art */}
          <path
            d="M1010 110 C1050 155 1045 215 995 255 C1005 205 995 160 970 130 Z"
            stroke="#9E1F1B"
            strokeWidth="2"
          />
          <path
            d="M130 430 C175 400 225 410 250 455 C205 470 155 460 130 430 Z"
            stroke="#223F2B"
            strokeWidth="2"
          />
        </svg>
      </div>
    );
  }

  // Default: "peaks" — Layered Himalayan Mountain Silhouettes + Pines + Ambient Glow
  return (
    <div
      aria-hidden="true"
      className={cn(
        "bg-pahadi-pattern pointer-events-none absolute inset-0 overflow-hidden select-none",
        className
      )}
    >
      <div className="absolute -top-20 left-1/4 h-96 w-96 rounded-full bg-mustard-soft/50 blur-3xl" />
      <div className="absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-chilli/10 blur-3xl" />

      {/* Layered Himalayan Peaks Silhouette */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-44 w-full sm:h-64"
      >
        <path
          d="M0,260 L160,150 L310,220 L520,95 L720,210 L940,80 L1160,195 L1320,120 L1440,180 L1440,320 L0,320 Z"
          fill="#223F2B"
          fillOpacity="0.06"
        />
        <path
          d="M0,285 L220,195 L410,255 L640,145 L870,245 L1090,155 L1290,235 L1440,190 L1440,320 L0,320 Z"
          fill="#9E1F1B"
          fillOpacity="0.05"
        />
      </svg>
    </div>
  );
}
