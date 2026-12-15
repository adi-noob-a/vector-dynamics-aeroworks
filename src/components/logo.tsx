type MarkProps = { className?: string; title?: string };

/** Vector Dynamics Aeroworks mark: a bi-colour swept "V" inside an open orbit ring, with a thrust vector leaving the ring. */
export function LogoMark({ className, title }: MarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path
        d="M43.02 17.82 A20 20 0 1 0 43.02 30.18"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M11.5 12.5 H18.3 L26 34.2 L24 38.6 Z" fill="currentColor" />
      <path d="M36.5 12.5 H29.7 L22 34.2 L24 38.6 Z" fill="#4C8DFF" />
      <path d="M33.2 24 H47" stroke="#4C8DFF" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={"flex items-center gap-3 " + (className ?? "")}>
      <LogoMark className="h-9 w-9 shrink-0 text-silver" />
      <span className="flex flex-col leading-none">
        <span className="display text-[0.82rem] font-semibold tracking-[0.16em] uppercase">Vector Dynamics</span>
        <span className="mt-1 font-mono text-[0.6rem] tracking-[0.42em] text-electric-soft uppercase">Aeroworks</span>
      </span>
    </span>
  );
}
