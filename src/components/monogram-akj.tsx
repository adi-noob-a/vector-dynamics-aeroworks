"use client";

import { motion, useReducedMotion } from "framer-motion";

export function MonogramAkj({
  monogram = "AKJ",
  index = "01",
  name = "Aditya Kumar Jha",
  role = "Co-Founder",
  location = "Ranchi · Jharkhand · India",
  tone = "light",
  className = "",
}: {
  monogram?: string;
  index?: string;
  name?: string;
  role?: string;
  location?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const reduced = useReducedMotion();
  const isLight = tone === "light";

  const bg = isLight ? "#F4F6F9" : "#0A1527";
  const frameStroke = isLight ? "rgba(10,18,34,0.22)" : "rgba(255,255,255,0.16)";
  const regStroke = isLight ? "rgba(10,18,34,0.40)" : "rgba(255,255,255,0.40)";
  const axisStroke = isLight ? "rgba(10,18,34,0.10)" : "rgba(255,255,255,0.08)";
  const upperStroke = isLight ? "#0A1222" : "#E6EBF1";
  const lowerStroke = isLight ? "#3B4658" : "#8FA3BF";
  const coreFill = isLight ? "#1F63D6" : "#2E7CF6";
  const textFill = isLight ? "#0A1222" : "#E6EBF1";
  const metaFill = isLight ? "#3B4658" : "#8FA3BF";

  // Unlabelled bottom ticks every 20px from x=40 to x=360
  const ticks = Array.from({ length: 17 }, (_, i) => {
    const x = 40 + i * 20;
    const tall = i % 5 === 0;
    return { x, y1: tall ? 472 : 476, y2: 484 };
  });

  const corners = [
    [16, 16],
    [384, 16],
    [16, 484],
    [384, 484],
  ] as const;

  return (
    <svg
      viewBox="0 0 400 500"
      role="img"
      aria-label={monogram + " monogram for " + name}
      className={"block h-auto w-full " + className}
    >
      {/* Outer frame */}
      <rect x="0.5" y="0.5" width="399" height="499" fill={bg} stroke={frameStroke} strokeWidth="1" />

      {/* 4 corner registration marks (+) */}
      {corners.map(([cx, cy]) => (
        <g key={cx + "-" + cy} stroke={regStroke} strokeWidth="1">
          <line x1={cx - 4} y1={cy} x2={cx + 4} y2={cy} />
          <line x1={cx} y1={cy - 4} x2={cx} y2={cy + 4} />
        </g>
      ))}

      {/* Coordinate hairlines (split-diamond axes) */}
      <line x1="200" y1="44" x2="200" y2="454" stroke={axisStroke} strokeWidth="1" />
      <line x1="32" y1="236" x2="368" y2="236" stroke={axisStroke} strokeWidth="1" />

      {/* Unlabelled bottom ticks */}
      <g stroke={axisStroke} strokeWidth="1">
        {ticks.map((t) => (
          <line key={t.x} x1={t.x} y1={t.y1} x2={t.x} y2={t.y2} />
        ))}
      </g>

      {/* Split-diamond construction: upper chevron */}
      {reduced ? (
        <path
          d="M 68 236 L 200 86 L 332 236"
          fill="none"
          stroke={upperStroke}
          strokeWidth="1.25"
          strokeOpacity="0.9"
        />
      ) : (
        <motion.path
          d="M 68 236 L 200 86 L 332 236"
          fill="none"
          stroke={upperStroke}
          strokeWidth="1.25"
          strokeOpacity="0.9"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      {/* Split-diamond construction: lower chevron */}
      {reduced ? (
        <path
          d="M 68 236 L 200 386 L 332 236"
          fill="none"
          stroke={lowerStroke}
          strokeWidth="1.25"
          strokeOpacity="0.9"
        />
      ) : (
        <motion.path
          d="M 68 236 L 200 386 L 332 236"
          fill="none"
          stroke={lowerStroke}
          strokeWidth="1.25"
          strokeOpacity="0.9"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      {/* Small rotated diamond core on lower vertical axis */}
      <rect
        x="195"
        y="325"
        width="10"
        height="10"
        fill={coreFill}
        transform="rotate(45 200 330)"
      />

      {/* Monogram letters */}
      {reduced ? (
        <text
          x="200"
          y="270"
          textAnchor="middle"
          fill={textFill}
          fontFamily="var(--font-geist-sans), Geist, ui-sans-serif, system-ui, sans-serif"
          fontSize="124"
          fontWeight="500"
          letterSpacing="0.04em"
        >
          {monogram}
        </text>
      ) : (
        <motion.text
          x="200"
          y="270"
          textAnchor="middle"
          fill={textFill}
          fontFamily="var(--font-geist-sans), Geist, ui-sans-serif, system-ui, sans-serif"
          fontSize="124"
          fontWeight="500"
          letterSpacing="0.04em"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {monogram}
        </motion.text>
      )}

      {/* Top metadata line */}
      <text
        x="32"
        y="36"
        fill={metaFill}
        fontFamily="var(--font-geist-mono), ui-monospace, monospace"
        fontSize="11"
        fontWeight="500"
        letterSpacing="0.14em"
      >
        {"FOUNDER · " + index}
      </text>
      <text
        x="368"
        y="36"
        textAnchor="end"
        fill={metaFill}
        fontFamily="var(--font-geist-mono), ui-monospace, monospace"
        fontSize="11"
        fontWeight="500"
        letterSpacing="0.14em"
      >
        VDA
      </text>

      {/* Bottom metadata line */}
      <text
        x="32"
        y="462"
        fill={metaFill}
        fontFamily="var(--font-geist-mono), ui-monospace, monospace"
        fontSize="10.5"
        fontWeight="500"
        letterSpacing="0.12em"
      >
        {location.toUpperCase()}
      </text>
      <text
        x="368"
        y="462"
        textAnchor="end"
        fill={metaFill}
        fontFamily="var(--font-geist-mono), ui-monospace, monospace"
        fontSize="10.5"
        fontWeight="500"
        letterSpacing="0.12em"
      >
        {role.toUpperCase()}
      </text>
    </svg>
  );
}
