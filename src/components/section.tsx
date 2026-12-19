import type { ReactNode } from "react";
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
  eyebrow,
  label,
  compact = false,
  bordered = true,
  className = "",
  children,
}: {
  id?: string;
  band?: BandTone;
  index?: string;
  eyebrow?: string;
  label?: string;
  meta?: string;
  compact?: boolean;
  bordered?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const tag = eyebrow ?? label;
  const borderCls = bordered
    ? band === "L"
      ? " border-t border-[rgba(10,18,34,0.14)]"
      : " border-t border-white/[0.08]"
    : "";

  return (
    <section id={id} className={bandClasses[band] + borderCls + " scroll-mt-20 " + className}>
      <div className={"container-x " + (compact ? "section-pad-compact" : "section-pad")}>
        {tag ? (
          <p className={"eyebrow md:text-xs mb-4 " + (band === "L" ? "text-ink-secondary" : "text-ice")}>
            {tag}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
