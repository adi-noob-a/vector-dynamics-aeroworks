"use client";

import Link from "next/link";
import { useState } from "react";
import { platformMatrix, type MatrixValueKind } from "@/lib/platforms";
import { Arrow, ButtonLink } from "./ui";

const COMPACT_KEYS = new Set([
  "Thrust class",
  "Intended for",
  "Development stage",
  "Detailed specifications",
]);

function valueClass(kind: MatrixValueKind, isLight: boolean) {
  if (kind === "figure") {
    return (
      "font-mono text-[1rem] font-medium tracking-[-0.02em] tabular-nums " +
      (isLight ? "text-ink" : "text-titanium-light")
    );
  }
  if (kind === "placeholder") {
    return "italic " + (isLight ? "text-ink-secondary" : "text-ice");
  }
  if (kind === "status") {
    return "font-mono text-[0.8125rem] uppercase tracking-[0.06em] " + (isLight ? "text-blue-deep" : "text-blue-bright");
  }
  return isLight ? "text-ink" : "text-titanium";
}

export function PlatformMatrix({
  tone = "dark",
  compact = false,
  showDetailLink = false,
}: {
  tone?: "light" | "dark";
  compact?: boolean;
  showDetailLink?: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const isLight = tone === "light";
  const borderCls = isLight ? "border-[rgba(10,18,34,0.14)]" : "border-white/[0.10]";
  const headingCls = isLight ? "text-ink" : "text-titanium-light";
  const labelCls = isLight ? "text-ink-secondary" : "text-ice";

  const rows = compact
    ? platformMatrix.rows.filter((r) => COMPACT_KEYS.has(r.key))
    : platformMatrix.rows;

  const cellPad = compact ? "py-3" : "py-5";

  return (
    <div>
      {/* Desktop (>= 768px): compact comparison table */}
      <div className="hidden md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Comparison of Vector Dynamics Aeroworks platforms: AS-100, AS-20, and ECU Platforms
          </caption>
          <thead>
            <tr className={"border-b " + borderCls}>
              <th scope="col" className="w-[22%] py-3 pr-5 align-bottom">
                <span className={"eyebrow " + labelCls}>Parameter</span>
              </th>
              {platformMatrix.columns.map((col) => (
                <th
                  key={col.id}
                  scope="col"
                  className={"w-[26%] border-l py-3 pl-5 pr-4 align-bottom " + borderCls}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className={"text-[1.125rem] font-medium tracking-[-0.015em] " + headingCls}>
                      {col.name}
                    </span>
                    <Link
                      href={col.href}
                      className={
                        "group inline-flex items-center gap-1 font-mono text-[0.75rem] uppercase tracking-[0.08em] transition-colors " +
                        (isLight ? "text-blue-deep hover:text-ink" : "text-blue-bright hover:text-titanium-light")
                      }
                    >
                      <span>View</span>
                      <Arrow />
                    </Link>
                  </div>
                  <p className={"mt-0.5 font-mono text-[0.75rem] " + labelCls}>{col.kind}</p>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className={"divide-y " + borderCls}>
            {rows.map((row) => (
              <tr key={row.key}>
                <th
                  scope="row"
                  className={"pr-5 align-top font-mono text-[0.75rem] font-medium tracking-[0.10em] uppercase " + cellPad + " " + labelCls}
                >
                  {row.key}
                </th>
                {row.values.map((val, i) => (
                  <td
                    key={platformMatrix.columns[i].id}
                    className={"border-l pl-5 pr-4 align-top text-[0.9375rem] leading-snug " + cellPad + " " + borderCls}
                  >
                    <span className={valueClass(val.kind, isLight)}>{val.text}</span>
                  </td>
                ))}
              </tr>
            ))}

            {!compact ? (
              <tr>
                <th scope="row" className="py-5 pr-5 align-middle">
                  <span className={"eyebrow " + labelCls}>Enquire</span>
                </th>
                {platformMatrix.columns.map((col) => (
                  <td key={col.id} className={"border-l py-5 pl-5 pr-4 align-middle " + borderCls}>
                    <ButtonLink
                      href={col.cta.href}
                      variant={isLight ? "secondary-light" : "secondary"}
                      className="min-h-11 w-full px-4 text-[0.875rem]"
                    >
                      {col.cta.label}
                    </ButtonLink>
                  </td>
                ))}
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {/* Mobile (< 768px): segmented switcher, zero horizontal scroll */}
      <div className="md:hidden">
        <div
          role="tablist"
          aria-label="Select platform to inspect"
          className={"grid grid-cols-3 border " + borderCls + " rounded-sm overflow-hidden"}
        >
          {platformMatrix.columns.map((col, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={col.id}
                type="button"
                role="tab"
                id={"tab-" + col.id}
                aria-selected={active}
                aria-controls={"panel-" + col.id}
                onClick={() => setActiveIdx(idx)}
                className={
                  "min-h-12 px-2 py-2.5 text-center font-mono text-[0.8125rem] font-medium tracking-[0.06em] uppercase transition-colors " +
                  (idx > 0 ? "border-l " + borderCls + " " : "") +
                  (active
                    ? isLight
                      ? "bg-ink text-titanium-light"
                      : "bg-blue-deep text-white"
                    : isLight
                      ? "bg-transparent text-ink"
                      : "bg-graphite-card text-titanium")
                }
              >
                {col.shortName}
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          {platformMatrix.columns.map((col, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <div
                key={col.id}
                id={"panel-" + col.id}
                role="tabpanel"
                aria-labelledby={"tab-" + col.id}
                hidden={!isSelected}
                className={
                  "rounded-sm border p-4 " +
                  (isLight ? "border-[rgba(10,18,34,0.14)] bg-paper" : "border-white/10 bg-graphite-card")
                }
              >
                <div className={"flex items-baseline justify-between gap-3 border-b pb-3 " + borderCls}>
                  <div>
                    <h3 className={"text-[1.25rem] font-medium tracking-[-0.015em] " + headingCls}>
                      {col.name}
                    </h3>
                    <p className={"font-mono text-[0.75rem] " + labelCls}>{col.kind}</p>
                  </div>
                  <Link
                    href={col.href}
                    className={
                      "group inline-flex min-h-11 items-center gap-1.5 font-mono text-[0.8125rem] " +
                      (isLight ? "text-blue-deep" : "text-blue-bright")
                    }
                  >
                    <span>View</span>
                    <Arrow />
                  </Link>
                </div>

                <dl className={"divide-y " + borderCls}>
                  {rows.map((row) => {
                    const val = row.values[idx];
                    return (
                      <div key={row.key} className="py-3">
                        <dt className={"eyebrow " + labelCls}>{row.key}</dt>
                        <dd className="mt-1 text-[0.9375rem] leading-snug">
                          <span className={valueClass(val.kind, isLight)}>{val.text}</span>
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footnote */}
      <div className={"mt-4 flex flex-col gap-2 border-t pt-3 md:flex-row md:items-center md:justify-between " + borderCls}>
        <p className={"text-[0.8125rem] leading-relaxed " + labelCls}>
          Thrust classes describe the class each programme is being developed for and are not validated performance figures.
        </p>
        {showDetailLink ? (
          <Link
            href="/engines#matrix"
            className={
              "group inline-flex min-h-11 shrink-0 items-center gap-2 text-[0.875rem] font-medium " +
              (isLight ? "text-blue-deep" : "text-titanium-light hover:text-blue-bright")
            }
          >
            <span>Compare programmes</span>
            <Arrow />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
