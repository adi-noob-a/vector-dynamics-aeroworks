import type { ReactNode } from "react";
import { DossierRule } from "./dossier-rule";
import type { BandTone } from "./status-stamp";

const bandClasses: Record<BandTone, string> = {
  A: "band-a",
  B: "band-b",
  L: "band-l",
  G: "bg-graphite text-titanium",
};

export function Section({
  id,
  band = "A",
  index,
  label,
  meta,
  compact = false,
  className = "",
  children,
}: {
  id?: string;
  band?: BandTone;
  index: string;
  label: string;
  meta?: string;
  compact?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={bandClasses[band] + " scroll-mt-20 " + className}>
      <DossierRule index={index} label={label} meta={meta} band={band} />
      <div className={"container-x " + (compact ? "section-pad-compact" : "section-pad")}>
        {children}
      </div>
    </section>
  );
}
