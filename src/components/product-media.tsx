import Image from "next/image";
import { mediaCaptions, type Engine, type SiteImage } from "@/lib/products";

export function MediaBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 border border-[rgba(201,209,218,0.28)] px-2.5 py-1 font-mono text-[0.75rem] font-medium tracking-[0.12em] text-titanium-light uppercase">
      <span className="h-1.5 w-1.5 bg-blue" aria-hidden="true" />
      {children}
    </span>
  );
}

export function Caption({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={"font-mono text-[0.8125rem] leading-relaxed tracking-[0.02em] text-ice " + className}>{children}</p>
  );
}

/** Status chip shown beside product imagery. */
export function ProtoChip({ className = "" }: { className?: string }) {
  return (
    <span
      className={
        "inline-flex items-center gap-2 border border-[rgba(201,209,218,0.28)] bg-midnight/85 px-2.5 py-1 font-mono text-[0.75rem] font-medium tracking-[0.12em] text-titanium-light uppercase backdrop-blur " +
        className
      }
    >
      <span className="h-1.5 w-1.5 bg-blue" aria-hidden="true" />
      Prototype · In development
    </span>
  );
}

export function ProductMedia({
  engine,
  priority = false,
  sizes = "(min-width: 1024px) 60vw, 100vw",
}: {
  engine: Engine;
  priority?: boolean;
  sizes?: string;
}) {
  const cap = mediaCaptions[engine.media.kind];
  return (
    <figure>
      <div className="relative aspect-[16/9] overflow-hidden border border-line bg-navy">
        <Image
          src={engine.media.src}
          alt={engine.media.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
        <ProtoChip className="absolute top-4 left-4" />
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        {engine.media.kind === "illustrative" ? (
          <Caption>{cap.note}</Caption>
        ) : (
          <>
            <MediaBadge>{cap.label}</MediaBadge>
            <Caption>{cap.note}</Caption>
          </>
        )}
      </figcaption>
    </figure>
  );
}

/** Generic figure for brand-kit imagery (schematics, bands). SVGs are served as-is. */
export function Figure({
  image,
  sizes = "(min-width: 1024px) 1100px, 100vw",
  className = "",
  aspect = "aspect-[20/9]",
  chip = false,
  scrollOnMobile = false,
}: {
  image: SiteImage;
  sizes?: string;
  className?: string;
  aspect?: string;
  chip?: boolean;
  scrollOnMobile?: boolean;
}) {
  const isSvg = image.src.endsWith(".svg");
  return (
    <figure className={className}>
      <div
        className={"relative overflow-hidden border border-line bg-navy " + (scrollOnMobile ? "overflow-x-auto" : "")}
        {...(scrollOnMobile ? { tabIndex: 0, role: "region", "aria-label": image.alt + " (scrollable)" } : {})}
      >
        <div className={"relative " + aspect + (scrollOnMobile ? " min-w-[44rem] md:min-w-0" : "")}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            unoptimized={isSvg}
            className="object-cover"
          />
          {chip ? <ProtoChip className="absolute top-4 left-4" /> : null}
        </div>
      </div>
      {image.caption ? (
        <figcaption className="mt-3">
          <Caption>{image.caption}</Caption>
          {scrollOnMobile ? <Caption className="lg:hidden">Scroll sideways to view the full diagram.</Caption> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
