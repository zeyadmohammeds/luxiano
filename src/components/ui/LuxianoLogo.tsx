import { cn } from "@/lib/utils";

interface LuxianoCrestProps {
  className?: string;
}

/**
 * Exact geometric vector tracing of the official LUXIANO "LU" monogram from logo.jpg:
 * sharp beveled L on left interlocking with notched V-base U on right.
 */
export function LuxianoCrest({ className }: LuxianoCrestProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-8 w-auto", className)}
    >
      {/* Left beveled L with angled top cut, sharp inner notch, and flared bottom foot */}
      <path
        d="M25 14L40 28V70L34 73H57L70 86H15L25 71V14Z"
        fill="currentColor"
      />
      {/* Right interlocking U with flared top serifs, V-point base, and blade notch on outer right stem */}
      <path
        d="M39 14H61V54L74 66L76 62L74 59L77 56V30L73 32L77 27V14H92L82 26L86 24V66L67 86L47 67V25L39 14Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface LuxianoLogoProps {
  className?: string;
  showSubtext?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "image-lockup" | "badge-only" | "monochrome";
}

/**
 * Official LUXIANO brand lockup backed by the authentic logo.jpg asset.
 */
export function LuxianoLogo({
  className,
  showSubtext = false,
  size = "md",
  variant = "image-lockup",
}: LuxianoLogoProps) {
  const badgeSizes = {
    sm: "h-9 w-9",
    md: "h-10 w-10 sm:h-11 sm:w-11",
    lg: "h-14 w-14",
  };

  const wordSizes = {
    sm: "text-sm tracking-[0.26em]",
    md: "text-base sm:text-[18px] tracking-[0.28em]",
    lg: "text-2xl tracking-[0.3em]",
  };

  if (variant === "badge-only") {
    return (
      <span
        className={cn(
          "relative inline-block overflow-hidden border border-[#F0ECE5]/15 bg-[#7B1113] shadow-md",
          badgeSizes[size],
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo.jpg"
          alt="LUXIANO official logo"
          className="h-full w-full scale-[1.18] object-cover"
        />
      </span>
    );
  }

  if (variant === "monochrome") {
    return (
      <span
        className={cn("inline-flex items-center gap-3 text-[#F0ECE5]", className)}
      >
        <LuxianoCrest className={size === "lg" ? "h-11" : "h-8"} />
        <span className="flex flex-col leading-none">
          <span className={cn("font-bold uppercase", wordSizes[size])}>
            LUXIANO
          </span>
          {showSubtext && (
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#A5A19C]">
              OWN THE LUXURY
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-3 text-[#F0ECE5]", className)}>
      <span
        className={cn(
          "relative shrink-0 overflow-hidden border border-[#E2CAA7]/25 bg-[#7B1113] shadow-[0_4px_16px_rgba(116,30,37,0.35)]",
          badgeSizes[size]
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo.jpg"
          alt="LUXIANO official logo"
          className="h-full w-full scale-[1.22] object-cover object-top"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("font-bold uppercase text-[#F0ECE5]", wordSizes[size])}>
          LUXIANO
        </span>
        {showSubtext && (
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.28em] text-[#DFC8A7]/80">
            OWN THE LUXURY
          </span>
        )}
      </span>
    </span>
  );
}
