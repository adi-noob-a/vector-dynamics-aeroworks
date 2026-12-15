import Image from "next/image";

/**
 * Brand logo system (public/brand/). Primary lockup: the STACKED logo
 * (mark centred above "VECTOR DYNAMICS / AEROWORKS"). The SVGs carry
 * width/height at 4x their viewBox, so display size is always set via CSS.
 * Mark-only is reserved for favicons/icons.
 */

/** Stacked lockup. size: "header" (compact, 48-60px tall) or "brand" (large brand moment). */
export function Logo({ className = "", size = "header" }: { className?: string; size?: "header" | "brand" }) {
  const dims = size === "brand" ? "h-28 w-auto sm:h-32" : "h-12 w-auto md:h-14 lg:h-[3.75rem]";
  return (
    <Image
      unoptimized
      src="/brand/logo-stacked.svg"
      alt="Vector Dynamics Aeroworks"
      width={155}
      height={92}
      className={"block " + dims + " " + className}
      decoding="async"
    />
  );
}

export function LogoStacked({ className = "" }: { className?: string }) {
  return <Logo size="brand" className={className} />;
}

/** Horizontal lockup, kept for secondary uses. */
export function LogoHorizontal({ className = "" }: { className?: string }) {
  return (
    <Image
      unoptimized
      src="/brand/logo-horizontal.svg"
      alt="Vector Dynamics Aeroworks"
      width={219}
      height={48}
      className={"block h-9 w-auto " + className}
      decoding="async"
    />
  );
}

export function LogoMark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <Image
      unoptimized
      src="/brand/logo-mark.svg"
      alt={title ?? ""}
      aria-hidden={title ? undefined : true}
      width={48}
      height={48}
      className={"block h-7 w-7 " + className}
      decoding="async"
    />
  );
}
