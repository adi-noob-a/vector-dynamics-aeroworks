const items = [
  { k: "AS-100", v: "1,000 N", l: "thrust class" },
  { k: "AS-20", v: "190 N", l: "thrust class" },
  { k: "Stage", v: "Prototype", l: "development" },
];

/** Restrained programme strip: only the published thrust classes and development stage. */
export function ThrustStrip({ className = "" }: { className?: string }) {
  return (
    <dl
      aria-label="Engine programmes at a glance"
      className={"grid grid-cols-3 divide-x divide-white/10 border border-white/15 bg-midnight/70 backdrop-blur-md " + className}
    >
      {items.map((i) => (
        <div key={i.k} className="px-3 py-4 sm:px-5 lg:px-6 lg:py-5">
          <dt className="font-mono text-[0.75rem] font-medium tracking-[0.12em] text-ice uppercase">{i.k}</dt>
          <dd className="mt-2 font-mono text-lg font-medium tracking-[-0.02em] text-titanium-light tabular-nums sm:text-2xl lg:text-[1.75rem]">
            {i.v}
          </dd>
          <dd className="mt-1 text-[0.8125rem] text-ice">{i.l}</dd>
        </div>
      ))}
    </dl>
  );
}
