import type { BandTone } from "./status-stamp";

/**
 * Clean minimal uppercase section eyebrow (no dossier numbering).
 */
export function DossierRule({
  label,
  meta,
  band = "A",
  className = "",
}: {
  index?: string;
  label: string;
  meta?: string;
  band?: BandTone;
  className?: string;
}) {
  const isLight = band === "L";
  const textCls = isLight ? "text-ink-secondary" : "text-ice";

  return (
    <div className={"flex items-center justify-between gap-4 " + className}>
      <span className={"eyebrow md:text-xs " + textCls}>{label}</span>
      {meta ? <span className={"eyebrow hidden md:inline " + textCls}>{meta}</span> : null}
    </div>
  );
}
