import type { ReactNode } from "react";
import type { BandTone } from "./status-stamp";

const bandClasses: Record<BandTone, string> = {
  A: "band-a",
  B: "band-b",
};

export function Section({
  id,
  band = "A",
  eyebrow,
  label,
  compact = false,
  bordered = true,
  className = "",
  children,
}: {
  id?: string;
  band?: BandTone;
  eyebrow?: string;
  label?: string;
  compact?: boolean;
  bordered?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const tag = eyebrow ?? label;
  const borderCls = bordered ? " border-t border-white/[0.08]" : "";

  return (
    <section id={id} className={bandClasses[band] + borderCls + " scroll-mt-20 " + className}>
      <div className={"container-x " + (compact ? "section-pad-compact" : "section-pad")}>
        {tag ? (
          <p className="eyebrow md:text-xs mb-4 text-ice">
            {tag}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
