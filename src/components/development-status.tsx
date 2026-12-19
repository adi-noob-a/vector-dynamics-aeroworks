const stages = [
  { index: "01", title: "Prototype development", note: "Current stage", current: true },
  { index: "02", title: "Validation testing", note: "Upcoming", current: false },
  { index: "03", title: "Specification release", note: "Upcoming", current: false },
  { index: "04", title: "Customer evaluation", note: "Upcoming", current: false },
] as const;

export function DevelopmentStatus({ name }: { name: string }) {
  return (
    <div>
      {/* Desktop horizontal ruled stage line */}
      <ol className="hidden grid-cols-4 md:grid">
        {stages.map((s) => (
          <li
            key={s.title}
            aria-current={s.current ? "step" : undefined}
            className="relative border-t border-white/[0.16] pt-8 pr-6"
          >
            {/* Square node sitting on the hairline */}
            <span
              aria-hidden="true"
              className={
                "absolute -top-[6px] left-0 block h-[11px] w-[11px] border " +
                (s.current
                  ? "border-blue bg-blue"
                  : "border-white/40 bg-midnight")
              }
            />
            <span className={"mono-index block " + (s.current ? "text-blue" : "text-ice")}>
              {s.index}
            </span>
            <p className={"mt-3 text-lg font-medium " + (s.current ? "text-titanium-light" : "text-titanium")}>
              {s.title}
            </p>
            <p
              className={
                "mt-1.5 font-mono text-[0.72rem] tracking-[0.12em] uppercase " +
                (s.current ? "text-blue-bright" : "text-ice")
              }
            >
              {s.note}
            </p>
          </li>
        ))}
      </ol>

      {/* Mobile vertical ruled stage line */}
      <ol className="space-y-0 md:hidden">
        {stages.map((s, i) => (
          <li
            key={s.title}
            aria-current={s.current ? "step" : undefined}
            className="relative flex gap-5 pb-7 last:pb-0"
          >
            {i < stages.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute top-3 bottom-0 left-[5px] w-px bg-white/[0.16]"
              />
            ) : null}
            <span
              aria-hidden="true"
              className={
                "relative z-10 mt-1.5 block h-[11px] w-[11px] shrink-0 border " +
                (s.current ? "border-blue bg-blue" : "border-white/40 bg-midnight")
              }
            />
            <div className="flex-1 border-b border-white/[0.08] pb-5 last:border-b-0">
              <div className="flex items-center justify-between gap-3">
                <span className={"mono-index " + (s.current ? "text-blue" : "text-ice")}>
                  {s.index}
                </span>
                <span
                  className={
                    "font-mono text-[0.6875rem] tracking-[0.12em] uppercase " +
                    (s.current ? "text-blue-bright" : "text-ice")
                  }
                >
                  {s.note}
                </span>
              </div>
              <p className={"mt-2 text-lg font-medium " + (s.current ? "text-titanium-light" : "text-titanium")}>
                {s.title}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-8 max-w-[66ch] text-sm leading-relaxed text-ice">
        {name} is currently in prototype development and is not available as a production unit. Later stages are shown
        as our intended path, not as commitments to dates.
      </p>
    </div>
  );
}
