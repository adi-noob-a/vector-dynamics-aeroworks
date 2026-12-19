export type BandTone = "A" | "B";

export function StatusStamp({
  label = "Prototype · In development",
  band = "A",
  onImage = false,
  className = "",
}: {
  label?: string;
  band?: BandTone;
  onImage?: boolean;
  className?: string;
}) {
  const boxCls = onImage
    ? "border-white/25 bg-graphite/95 text-titanium-light"
    : "border-white/25 bg-transparent text-titanium-light";

  const dotCls = band === "A" && !onImage ? "bg-blue" : "bg-blue-bright";

  return (
    <span
      className={
        "inline-flex items-center gap-2 border px-2.5 py-1.5 font-mono text-[0.72rem] leading-none font-medium tracking-[0.12em] uppercase " +
        boxCls +
        " " +
        className
      }
    >
      <span className={"h-1.5 w-1.5 shrink-0 " + dotCls} aria-hidden="true" />
      {label}
    </span>
  );
}
