import Image from "next/image";
import { EngineSchematic } from "./engine-schematic";
import { mediaCaptions, type Engine } from "@/lib/products";

export function MediaBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 border border-electric/40 bg-electric/10 px-2.5 py-1 font-mono text-[0.65rem] tracking-[0.16em] text-electric-soft uppercase">
      <span className="h-1.5 w-1.5 rounded-full bg-electric" aria-hidden="true" />
      {children}
    </span>
  );
}

export function ProductMedia({ engine, priority = false }: { engine: Engine; priority?: boolean }) {
  if (engine.media) {
    const cap = mediaCaptions[engine.media.kind];
    return (
      <figure>
        <div className="relative aspect-[16/9] overflow-hidden border border-white/[0.08] bg-navy">
          <Image
            src={engine.media.src}
            alt={engine.media.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted">
          <MediaBadge>{cap.label}</MediaBadge>
          <span>{cap.note}</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure>
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border border-white/[0.08] bg-gradient-to-b from-navy-2 to-midnight grid-bg sm:aspect-[16/9]">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(76,141,255,0.14),transparent_65%)]"
          aria-hidden="true"
        />
        <EngineSchematic variant={engine.slug} idPrefix={"pm-" + engine.slug} className="relative w-[92%]" />
        <span className="absolute top-4 left-4 font-mono text-[0.65rem] tracking-[0.2em] text-muted uppercase">
          {engine.name} · {engine.thrustClass} class
        </span>
      </div>
      <figcaption className="mt-4 flex flex-col gap-3 text-xs leading-relaxed text-muted sm:flex-row sm:items-center">
        <MediaBadge>Illustrative concept</MediaBadge>
        <span>
          Not a photograph or CAD render of the actual product. CAD renders will appear here once released.
        </span>
      </figcaption>
    </figure>
  );
}
