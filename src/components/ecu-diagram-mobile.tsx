const groups = [
  { title: "Sensor inputs", items: ["Shaft speed", "Gas temperature", "Pressure", "Throttle command"] },
  { title: "Control unit", items: ["Signal conditioning", "Control logic", "Safety monitoring", "Communications"] },
  { title: "Actuator outputs", items: ["Fuel delivery", "Ignition", "Starter", "Telemetry & logging"] },
];

/** Simplified vertical version of the generic ECU block diagram for small screens. */
export function EcuDiagramMobile() {
  return (
    <figure className="md:hidden" aria-label="Generic engine control unit block diagram: sensor inputs, control unit, actuator outputs">
      <div className="border border-line bg-navy p-5 grid-bg">
        {groups.map((g, i) => (
          <div key={g.title}>
            <div className={"border p-4 " + (i === 1 ? "border-blue/60 bg-navy-2" : "border-white/15 bg-midnight/70")}>
              <p className="font-mono text-[0.75rem] font-medium tracking-[0.12em] text-ice uppercase">{g.title}</p>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-[0.875rem] text-titanium-light">
                {g.items.map((it) => (
                  <li key={it} className="border border-white/10 px-2.5 py-2">{it}</li>
                ))}
              </ul>
            </div>
            {i < groups.length - 1 ? (
              <div className="flex justify-center py-2" aria-hidden="true">
                <svg width="14" height="28" viewBox="0 0 14 28" fill="none" stroke="#2E7CF6" strokeWidth="1.25">
                  <path d="M7 0v26M1 20l6 6 6-6" />
                </svg>
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 font-mono text-[0.8125rem] leading-relaxed text-ice">
        Illustrative block diagram — not a product specification
      </figcaption>
    </figure>
  );
}
