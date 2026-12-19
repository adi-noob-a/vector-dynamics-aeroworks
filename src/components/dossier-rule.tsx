import type { BandTone } from "./status-stamp";

export function DossierRule({
  index,
  label,
  meta,
  band = "A",
  className = "",
}: {
  index: string;
  label: string;
  meta?: string;
  band?: BandTone;
  className?: string;
}) {
  const isLight = band === "L";
  const borderCls = isLight ? "border-[rgba(10,18,34,0.14)]" : "border-white/[0.08]";
  const indexCls = isLight ? "text-blue-deep" : band === "A" ? "text-blue" : "text-blue-bright";
  const textCls = isLight ? "text-ink-secondary" : "text-ice";

  return (
    <div className={"w-full border-t border-b " + borderCls + " " + className}>
      <div className="container-x flex min-h-9 items-center justify-between gap-4 py-2 md:min-h-10">
        <div className="flex items-center gap-4">
          <span className={"dossier-label tabular-nums " + indexCls}>§ {index}</span>
          <span className={"dossier-label " + textCls}>{label}</span>
        </div>
        {meta ? (
          <span className={"dossier-label hidden md:inline " + textCls}>{meta}</span>
        ) : null}
      </div>
    </div>
  );
}
