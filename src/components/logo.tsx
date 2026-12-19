import Image from "next/image";

/**
 * Brand logo system (public/brand/). Primary lockup: the STACKED logo
 * (mark centred above "VECTOR DYNAMICS / AEROWORKS"). Brand minimum width
 * for the stacked lockup is 96px (57px tall at 1.685:1 aspect ratio).
 */
export function Logo({
  className = "",
  size = "header",
}: {
  className?: string;
  size?: "header" | "brand" | "footer";
}) {
  const dims =
    size === "brand"
      ? "h-24 w-auto"
      : size === "footer"
        ? "h-14 w-auto"
        : "h-[57px] w-auto lg:h-[58px]";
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
