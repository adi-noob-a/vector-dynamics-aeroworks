import Link from "next/link";
import type { ReactNode } from "react";
import type { BandTone } from "./status-stamp";

export function IndexRow({
  index,
  title,
  body,
  meta,
  href,
  band = "A",
  asHeading = "h3",
  children,
}: {
  index: string;
  title: string;
  body?: string;
  meta?: ReactNode;
  href?: string;
  band?: BandTone;
  asHeading?: "h2" | "h3" | "p";
  children?: ReactNode;
}) {
  const isLight = band === "L";
  const borderCls = isLight ? "border-[rgba(10,18,34,0.14)]" : "border-white/[0.12]";
  const hoverCls = href
    ? isLight
      ? "hover:bg-[rgba(10,18,34,0.04)]"
      : "hover:bg-white/[0.03]"
    : "";
  const indexCls = isLight ? "text-blue-deep" : band === "A" ? "text-blue" : "text-blue-bright";
  const titleCls = isLight ? "text-ink" : "text-titanium-light";
  const bodyCls = isLight ? "text-ink-secondary" : "text-titanium";
  const arrowCls = isLight ? "text-blue-deep" : "text-titanium-light";

  const Heading = asHeading;

  return (
    <div
      className={
        "group relative border-t py-6 transition-colors duration-200 md:py-7 " +
        borderCls +
        " " +
        hoverCls
      }
    >
      <div className="grid gap-3 md:grid-cols-12 md:items-start md:gap-6">
        <div className="flex items-center justify-between md:col-span-1 md:block">
          <span className={"mono-index " + indexCls}>{index}</span>
          {href ? (
            <span
              className={
                "inline-flex font-mono text-sm transition-transform duration-200 group-hover:translate-x-1 md:hidden " +
                arrowCls
              }
              aria-hidden="true"
            >
              →
            </span>
          ) : null}
        </div>
        <div className={meta || href ? "md:col-span-8" : "md:col-span-11"}>
          <Heading className={"type-h3 " + titleCls}>
            {href ? (
              <Link
                href={href}
                className="inline-flex min-h-11 items-center after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:outline-2 after:focus-visible:outline-offset-[-2px]"
              >
                {title}
              </Link>
            ) : (
              title
            )}
          </Heading>
          {body ? <p className={"mt-2 max-w-[60ch] text-[0.95rem] leading-relaxed " + bodyCls}>{body}</p> : null}
          {children}
        </div>
        {meta || href ? (
          <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
            {meta ? <div>{meta}</div> : null}
            {href ? (
              <span
                className={
                  "hidden font-mono text-base transition-transform duration-200 group-hover:translate-x-1 md:inline-flex " +
                  arrowCls
                }
                aria-hidden="true"
              >
                →
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
