const stages = [
  { title: "Prototype development", note: "Current stage", current: true },
  { title: "Validation testing", note: "Upcoming", current: false },
  { title: "Specification release", note: "Upcoming", current: false },
  { title: "Customer evaluation", note: "Upcoming", current: false },
];

export function DevelopmentStatus({ name }: { name: string }) {
  return (
    <div>
      <ol className="grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid-cols-4">
        {stages.map((s, i) => (
          <li
            key={s.title}
            className={"relative bg-midnight p-6 " + (s.current ? "bg-gradient-to-b from-navy-2 to-midnight" : "")}
            aria-current={s.current ? "step" : undefined}
          >
            {s.current ? <span className="absolute inset-x-0 top-0 h-0.5 bg-electric" aria-hidden="true" /> : null}
            <span className="font-mono text-[0.7rem] text-muted">{"0" + (i + 1)}</span>
            <p className={"mt-4 font-medium " + (s.current ? "text-silver" : "text-titanium/70")}>{s.title}</p>
            <p className={"mt-1 font-mono text-[0.68rem] tracking-[0.14em] uppercase " + (s.current ? "text-electric-soft" : "text-muted")}>
              {s.note}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">
        {name} is currently in prototype development and is not available as a production unit. Later stages are
        shown as our intended path, not as commitments to dates.
      </p>
    </div>
  );
}
