const groups = [
  { index: "01", title: "Sensor inputs", items: ["Shaft speed", "Gas temperature", "Pressure", "Throttle command"] },
  { index: "02", title: "Control unit", items: ["Signal conditioning", "Control logic", "Safety monitoring", "Communications"] },
  { index: "03", title: "Actuator outputs", items: ["Fuel delivery", "Ignition", "Starter", "Telemetry & logging"] },
] as const;

/** Simplified vertical version of the generic ECU block diagram for small screens (< 768px). */
export function EcuDiagramMobile() {
  return (
    <figure
      className="md:hidden"
      aria-label="Generic engine control unit block diagram: sensor inputs, control unit, actuator outputs"
    >
      <div className="space-y-0 border-t border-b border-white/[0.14] py-6">
        {groups.map((g, i) => (
          <div key={g.title}>
            <div
              className={
                "border p-4 " +
                (i === 1 ? "border-blue-bright/60 bg-navy-2" : "border-white/[0.14] bg-midnight")
              }
            >
              <div className="flex items-center gap-3">
                <span className="mono-index text-blue-bright">{g.index}</span>
                <p className="dossier-label text-ice">{g.title}</p>
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-[0.875rem] text-titanium-light">
                {g.items.map((it) => (
                  <li key={it} className="border border-white/[0.10] px-2.5 py-2">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
            {i < groups.length - 1 ? (
              <div className="flex justify-center py-2.5" aria-hidden="true">
                <span className="font-mono text-sm text-blue-bright">↓</span>
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 font-mono text-[0.8125rem] leading-relaxed tracking-[0.02em] text-ice">
        FIG. 05 · Illustrative block diagram — not a product specification
      </figcaption>
    </figure>
  );
}
