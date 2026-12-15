/** Decorative front-view turbine graphic for heroes. Purely illustrative. */
export function TurbineDisc({ className }: { className?: string }) {
  const blades = Array.from({ length: 23 }, (_, i) => (i * 360) / 23);
  const ticks = Array.from({ length: 96 }, (_, i) => (i * 360) / 96);
  return (
    <svg viewBox="-160 -160 320 320" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="td-core" r="0.5">
          <stop offset="0" stopColor="#4C8DFF" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#1B3A75" stopOpacity="0.25" />
          <stop offset="1" stopColor="#060A13" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="td-blade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EEF1F5" stopOpacity="0.9" />
          <stop offset="1" stopColor="#95A1B3" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <circle r="158" fill="url(#td-core)" />
      <g stroke="#C4CBD5" fill="none">
        {ticks.map((a, i) => (
          <line
            key={a}
            x1="0"
            y1={-146}
            x2="0"
            y2={i % 8 === 0 ? -138 : -142}
            strokeOpacity={i % 8 === 0 ? 0.6 : 0.25}
            strokeWidth="0.6"
            transform={"rotate(" + a + ")"}
          />
        ))}
        <circle r="134" strokeOpacity="0.35" strokeWidth="0.8" />
        <circle r="128" strokeOpacity="0.15" strokeWidth="0.6" />
      </g>
      <g className="spin-slow">
        {blades.map((a) => (
          <path
            key={a}
            d="M0 -36 C16 -58 24 -92 14 -126 L4 -126 C10 -96 4 -62 -6 -38 Z"
            fill="url(#td-blade)"
            fillOpacity="0.16"
            stroke="#C4CBD5"
            strokeOpacity="0.55"
            strokeWidth="0.7"
            transform={"rotate(" + a + ")"}
          />
        ))}
        <circle r="36" fill="#0A1324" stroke="#C4CBD5" strokeOpacity="0.6" strokeWidth="0.8" />
        <circle r="18" fill="none" stroke="#4C8DFF" strokeOpacity="0.8" strokeWidth="1" />
        <circle r="4" fill="#8DB8FF" />
      </g>
    </svg>
  );
}
