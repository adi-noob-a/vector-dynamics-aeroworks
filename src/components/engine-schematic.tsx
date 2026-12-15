/**
 * Illustrative line-art cutaway of a generic mini jet engine.
 * NOT a representation of the actual AS-100 / AS-20 hardware - always shown with an
 * "Illustrative concept" caption.
 */
export function EngineSchematic({
  variant = "as-100",
  idPrefix,
  className,
  labels = true,
}: {
  variant?: "as-100" | "as-20";
  idPrefix: string;
  className?: string;
  labels?: boolean;
}) {
  const k = variant === "as-20" ? 0.8 : 1;
  const X = (x: number) => Math.round((240 + (x - 240) * k) * 10) / 10;
  const half = idPrefix + "-half";
  const glow = idPrefix + "-glow";
  const holes = [] as number[];
  for (let x = X(290); x < X(450); x += 26 * k) holes.push(Math.round(x));

  const callouts = [
    { x: 92, y: 98, label: "Intake" },
    { x: 182, y: 112, label: "Compressor" },
    { x: X(366), y: 104, label: "Combustor" },
    { x: X(514), y: 108, label: "Turbine" },
    { x: X(672), y: 108, label: "Nozzle" },
  ];

  return (
    <svg viewBox="0 0 800 320" className={className} role="img" aria-labelledby={idPrefix + "-t"}>
      <title id={idPrefix + "-t"}>
        Illustrative line drawing of a generic mini jet engine cutaway - not a photograph or CAD render of the actual product
      </title>
      <defs>
        <radialGradient id={glow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#4C8DFF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#4C8DFF" stopOpacity="0" />
        </radialGradient>
        <g id={half} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* casing */}
          <path
            d={"M60 112 C60 90 80 76 114 76 L" + X(560) + " 76 L" + X(690) + " 110 L" + X(700) + " 113"}
            stroke="#C4CBD5"
            strokeWidth="1.6"
          />
          <path d={"M114 83 L" + X(556) + " 83 L" + X(682) + " 115"} stroke="#C4CBD5" strokeOpacity="0.35" />
          {/* compressor shroud + wheel */}
          <path d="M118 94 C160 94 190 90 210 88" stroke="#C4CBD5" strokeOpacity="0.6" />
          <path d="M138 156 C168 154 196 140 206 94" stroke="#EEF1F5" strokeWidth="1.4" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={"M" + (146 + i * 10) + " " + (154 - i * 2) + " Q" + (166 + i * 7) + " " + (128 - i * 3) + " " + (170 + i * 7) + " " + (95 + i)}
              stroke="#C4CBD5"
              strokeOpacity="0.55"
            />
          ))}
          {/* diffuser */}
          {[0, 1, 2].map((i) => (
            <path key={i} d={"M" + (214 + i * 10) + " 90 L" + (226 + i * 10) + " 106"} stroke="#C4CBD5" strokeOpacity="0.5" />
          ))}
          {/* combustor liner */}
          <rect x={X(262)} y="96" width={X(470) - X(262)} height="40" rx="18" stroke="#C4CBD5" strokeWidth="1.3" />
          {holes.map((x) => (
            <circle key={x} cx={x} cy="104" r="2.2" stroke="#C4CBD5" strokeOpacity="0.6" />
          ))}
          <ellipse cx={X(366)} cy="118" rx={70 * k} ry="10" fill={"url(#" + glow + ")"} />
          {/* nozzle guide vanes */}
          {[0, 1, 2].map((i) => (
            <path key={i} d={"M" + (X(480) + i * 6) + " 100 L" + (X(492) + i * 6) + " 130"} stroke="#C4CBD5" strokeOpacity="0.6" />
          ))}
          {/* turbine */}
          <rect x={X(504)} y="98" width="20" height="38" rx="2" stroke="#EEF1F5" strokeWidth="1.3" />
          <rect x={X(500)} y="136" width="28" height="18" rx="2" stroke="#C4CBD5" strokeOpacity="0.6" />
          {/* shaft + bearings */}
          <path d={"M140 156 L" + X(530) + " 156"} stroke="#C4CBD5" strokeOpacity="0.7" />
          <rect x="226" y="144" width="16" height="10" rx="2" stroke="#C4CBD5" strokeOpacity="0.5" />
          <rect x={X(470)} y="144" width="16" height="10" rx="2" stroke="#C4CBD5" strokeOpacity="0.5" />
          {/* tail cone */}
          <path d={"M" + X(530) + " 134 Q" + X(610) + " 140 " + X(652) + " 160"} stroke="#C4CBD5" strokeOpacity="0.75" />
          {/* flow */}
          <path className="flow-line" d="M10 104 L70 108" stroke="#4C8DFF" strokeOpacity="0.8" />
          <path className="flow-line" d="M10 128 L120 132" stroke="#4C8DFF" strokeOpacity="0.6" />
          <path className="flow-line" d={"M" + X(640) + " 132 L790 140"} stroke="#4C8DFF" strokeOpacity="0.8" />
          <path className="flow-line" d={"M" + X(660) + " 150 L790 154"} stroke="#4C8DFF" strokeOpacity="0.6" />
        </g>
      </defs>

      <line x1="16" y1="160" x2="784" y2="160" stroke="#95A1B3" strokeOpacity="0.4" strokeDasharray="10 6 2 6" />
      <use href={"#" + half} />
      <use href={"#" + half} transform="matrix(1 0 0 -1 0 320)" />

      {labels &&
        callouts.map((c) => (
          <g key={c.label}>
            <circle cx={c.x} cy={c.y} r="2.5" fill="#8DB8FF" />
            <path d={"M" + c.x + " " + c.y + " L" + c.x + " 40"} stroke="#8DB8FF" strokeOpacity="0.45" />
            <text
              x={c.x}
              y="30"
              textAnchor="middle"
              fill="#95A1B3"
              style={{ font: "500 11px var(--font-jbmono), monospace", letterSpacing: "0.16em" }}
            >
              {c.label.toUpperCase()}
            </text>
          </g>
        ))}
    </svg>
  );
}
