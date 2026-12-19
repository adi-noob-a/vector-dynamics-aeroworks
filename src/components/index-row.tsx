import Link from "next/link";
import type { BandTone } from "./status-stamp";
import { Arrow } from "./ui";

export function IndexRow({
  index,
  title,
  body,
  href,
  band = "A",
  asHeading = "h3",
}: {
  index: string;
  title: string;
  body: string;
  href?: string;
  band?: BandTone;
  asHeading?: "h2" | "h3" | "div";
}) {
  const borderCls = "border-white/[0.12]";
  const hoverCls = href ? "hover:bg-white/[0.025]" : "";
  const indexCls = band === "A" ? "text-blue" : "text-blue-bright";
  const titleCls = "text-titanium-light";
  const bodyCls = "text-titanium";

  const HeadingTag = asHeading;

  const content = (
    <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-2 sm:grid-cols-[3rem_minmax(0,14rem)_1fr_auto] sm:gap-x-8">
      <span className={"mono-index " + indexCls}>{index}</span>
      <HeadingTag className={"type-h3 " + titleCls}>{title}</HeadingTag>
      <p className={"col-span-2 text-[0.9375rem] leading-relaxed sm:col-span-1 " + bodyCls}>{body}</p>
      {href ? (
        <span className={"hidden justify-self-end font-mono text-sm sm:inline-block " + titleCls}>
          <Arrow />
        </span>
      ) : null}
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={"group block border-t py-6 transition-colors duration-200 " + borderCls + " " + hoverCls}
      >
        {content}
      </Link>
    );
  }

  return <div className={"border-t py-6 " + borderCls}>{content}</div>;
}
