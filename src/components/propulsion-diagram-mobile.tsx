const gasPath = [
  { index: "01", title: "Intake", detail: "Ambient air capture & inlet flow conditioning" },
  { index: "02", title: "Compressor", detail: "Pressure rise ahead of combustion" },
  { index: "03", title: "Combustor", detail: "Continuous fuel-air burning in compact volume" },
  { index: "04", title: "Turbine", detail: "Shaft power extraction to drive compressor" },
  { index: "05", title: "Exhaust", detail: "Nozzle acceleration generating net thrust" },
] as const;

const ecuLoops = [
  { label: "Sensing", detail: "Speed, gas temperature, pressure & throttle command" },
  { label: "Control logic", detail: "Closed-loop regulation, sequencing & safety limits" },
  { label: "Actuation", detail: "Fuel delivery, ignition, starter & telemetry" },
] as const;

/** Crisp vertical schematic for mobile (< 768px) so labels remain fully legible at 390px with zero horizontal scroll. */
export function PropulsionDiagramMobile() {
  return (
    <figure
      className="md:hidden"
      aria-label="Architectural schematic of a single-spool turbojet gas path coupled to a closed-loop Engine Control Unit"
    >
      <div className="border-t border-b border-white/[0.14] py-6">
        <p className="dossier-label text-blue">Single-spool turbojet gas path</p>
        <ol className="mt-5 space-y-0">
          {gasPath.map((station, i) => (
            <li key={station.index} className="relative flex gap-4 pb-5 last:pb-0">
              {i < gasPath.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute top-6 bottom-0 left-[11px] w-px bg-white/[0.16]"
                />
              ) : null}
              <span className="mono-index relative z-10 flex h-6 w-6 shrink-0 items-center justify-center border border-white/25 bg-midnight text-[0.6875rem] text-blue">
                {station.index}
              </span>
              <div className="border-b border-white/[0.08] pb-4 flex-1 last:border-b-0">
                <p className="text-base font-medium text-titanium-light">{station.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ice">{station.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6 border-t border-white/[0.14] pt-6">
          <p className="dossier-label text-blue-bright">Closed-loop Engine Control Unit (ECU)</p>
          <dl className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {ecuLoops.map((loop) => (
              <div key={loop.label} className="py-3.5">
                <dt className="font-mono text-xs font-medium tracking-[0.12em] text-titanium-light uppercase">
                  {loop.label}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-ice">{loop.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <figcaption className="mt-3 font-mono text-[0.8125rem] leading-relaxed tracking-[0.02em] text-ice">
        FIG. 01 · Illustrative engineering schematic — generic propulsion architecture, not a product drawing
      </figcaption>
    </figure>
  );
}
