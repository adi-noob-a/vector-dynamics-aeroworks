"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};
import { platformMatrix } from "@/lib/platforms";
import { StatusStamp } from "./status-stamp";
import { Arrow, ButtonLink } from "./ui";

export function PlatformMatrix({
  tone = "light",
  showDetailLink = false,
}: {
  tone?: "light" | "dark";
  showDetailLink?: boolean;
}) {
  const isLight = tone === "light";
  const [activeIdx, setActiveIdx] = useState(0);
  const hydrated = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const { columns, rows } = platformMatrix;

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % columns.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + columns.length) % columns.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = columns.length - 1;
    else return;

    e.preventDefault();
    setActiveIdx(next);
    tabRefs.current[next]?.focus();
  };

  const ruleCls = isLight ? "border-[rgba(10,18,34,0.14)]" : "border-white/[0.10]";
  const headerRuleCls = isLight ? "border-[rgba(10,18,34,0.60)]" : "border-white/40";
  const labelCls = isLight ? "text-ink-secondary" : "text-ice";
  const textCls = isLight ? "text-ink" : "text-titanium-light";
  const accentCls = isLight ? "text-blue-deep" : "text-blue-bright";
  const colHoverBg = isLight ? "bg-[rgba(10,18,34,0.035)]" : "bg-white/[0.03]";

  return (
    <div>
      {/* Desktop / Tablet table (>= 768px) */}
      <div className="hidden md:block">
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">
            Comparison of Vector Dynamics Aeroworks platforms using published information only
          </caption>
          <colgroup>
            <col className="w-[22%]" />
            <col className="w-[26%]" />
            <col className="w-[26%]" />
            <col className="w-[26%]" />
          </colgroup>
          <thead>
            <tr className={"border-b " + headerRuleCls}>
              <th scope="col" className={"py-5 pr-4 align-bottom dossier-label font-medium " + labelCls}>
                Attribute
              </th>
              {columns.map((col, colIdx) => (
                <th
                  key={col.id}
                  scope="col"
                  onMouseEnter={() => setHoveredCol(colIdx)}
                  onMouseLeave={() => setHoveredCol(null)}
                  className={
                    "border-l px-4 py-6 align-bottom transition-colors duration-200 lg:px-6 " +
                    ruleCls +
                    " " +
                    (hoveredCol === colIdx ? colHoverBg : "")
                  }
                >
                  <span className={"mono-index block " + accentCls}>{col.code}</span>
                  <Link
                    href={col.href}
                    className={
                      "mt-2 inline-block text-[1.5rem] leading-[1.08] font-medium tracking-[-0.02em] lg:text-[2rem] " +
                      textCls +
                      " " +
                      (hoveredCol === colIdx
                        ? isLight
                          ? "underline decoration-blue-deep decoration-1 underline-offset-4"
                          : "underline decoration-blue-bright decoration-1 underline-offset-4"
                        : "")
                    }
                  >
                    {col.name}
                  </Link>
                  <span className={"mt-2 block dossier-label " + labelCls}>{col.kind}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className={"border-b " + ruleCls}>
                <th
                  scope="row"
                  className={"py-5 pr-4 align-top dossier-label font-medium " + labelCls}
                >
                  {row.key}
                </th>
                {row.values.map((val, colIdx) => (
                  <td
                    key={columns[colIdx].id}
                    onMouseEnter={() => setHoveredCol(colIdx)}
                    onMouseLeave={() => setHoveredCol(null)}
                    className={
                      "border-l px-4 py-5 align-top transition-colors duration-200 lg:px-6 " +
                      ruleCls +
                      " " +
                      (hoveredCol === colIdx ? colHoverBg : "")
                    }
                  >
                    {val.kind === "figure" ? (
                      <span
                        className={
                          "font-mono text-[1.375rem] leading-tight font-medium tracking-[-0.02em] tabular-nums lg:text-[1.75rem] " +
                          textCls
                        }
                      >
                        {val.text}
                      </span>
                    ) : val.kind === "status" ? (
                      <StatusStamp label={val.text} band={isLight ? "L" : "B"} />
                    ) : val.kind === "placeholder" ? (
                      <span className={"font-mono text-[0.8125rem] leading-relaxed " + labelCls}>
                        <span aria-hidden="true" className="mr-1.5">—</span>
                        {val.text}
                      </span>
                    ) : (
                      <span className={"text-[0.9375rem] leading-relaxed lg:text-base " + textCls}>
                        {val.text}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className="py-6 pr-4" />
              {columns.map((col, colIdx) => (
                <td
                  key={col.id}
                  onMouseEnter={() => setHoveredCol(colIdx)}
                  onMouseLeave={() => setHoveredCol(null)}
                  className={
                    "border-l px-4 py-6 align-top transition-colors duration-200 lg:px-6 " +
                    ruleCls +
                    " " +
                    (hoveredCol === colIdx ? colHoverBg : "")
                  }
                >
                  <div className="flex flex-col items-start gap-3">
                    <Link
                      href={col.href}
                      className={
                        "group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium underline underline-offset-4 " +
                        (isLight
                          ? "text-ink decoration-[rgba(10,18,34,0.35)] hover:text-blue-deep hover:decoration-blue-deep"
                          : "text-titanium-light decoration-white/30 hover:text-blue-bright hover:decoration-blue-bright")
                      }
                    >
                      <span>{col.viewLabel}</span>
                      <Arrow />
                    </Link>
                    <ButtonLink
                      href={col.cta.href}
                      variant={isLight ? "secondary-light" : "secondary"}
                      className="w-full px-4 text-[0.875rem]"
                    >
                      {col.cta.label}
                    </ButtonLink>
                  </div>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Mobile segmented tab switcher (< 768px) — zero horizontal scroll, progressive enhancement */}
      <div className="md:hidden">
        {hydrated ? (
          <div
            role="tablist"
            aria-label="Choose a platform"
            className={
              "grid h-12 w-full grid-cols-3 border " +
              (isLight ? "border-[rgba(10,18,34,0.28)]" : "border-white/25")
            }
          >
            {columns.map((col, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={col.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={"tab-" + col.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={"panel-" + col.id}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => onTabKeyDown(e, idx)}
                  className={
                    "flex h-full items-center justify-center gap-2 font-mono text-[0.8125rem] font-medium tracking-[0.10em] uppercase transition-colors duration-200 " +
                    (idx > 0
                      ? isLight
                        ? "border-l border-[rgba(10,18,34,0.22)] "
                        : "border-l border-white/20 "
                      : "") +
                    (selected
                      ? isLight
                        ? "bg-ink text-titanium-light"
                        : "bg-titanium-light text-ink"
                      : isLight
                        ? "bg-transparent text-ink-secondary"
                        : "bg-transparent text-ice")
                  }
                >
                  {selected ? (
                    <span
                      className={"h-1.5 w-1.5 shrink-0 " + (isLight ? "bg-blue-bright" : "bg-blue-deep")}
                      aria-hidden="true"
                    />
                  ) : null}
                  <span>{col.shortName}</span>
                </button>
              );
            })}
          </div>
        ) : null}

        <div className={hydrated ? "mt-6" : "space-y-12"}>
          {columns.map((col, colIdx) => {
            const isHidden = hydrated && colIdx !== activeIdx;
            return (
              <div
                key={col.id}
                id={"panel-" + col.id}
                role="tabpanel"
                aria-labelledby={"tab-" + col.id}
                tabIndex={0}
                hidden={isHidden}
                className="min-h-[42rem]"
              >
                <div className={"border-b pb-5 " + headerRuleCls}>
                  <span className={"mono-index " + accentCls}>{col.code}</span>
                  <h3 className={"mt-1.5 text-[2.25rem] leading-[1.02] font-medium tracking-[-0.03em] " + textCls}>
                    {col.name}
                  </h3>
                  <p className={"mt-2 dossier-label " + labelCls}>{col.kind}</p>
                </div>

                <dl className={"divide-y " + (isLight ? "divide-[rgba(10,18,34,0.14)]" : "divide-white/[0.10]")}>
                  {rows.map((row) => {
                    const val = row.values[colIdx];
                    return (
                      <div key={row.key} className="py-3.5">
                        <dt className={"dossier-label " + labelCls}>{row.key}</dt>
                        <dd className="mt-1.5">
                          {val.kind === "figure" ? (
                            <span
                              className={
                                "font-mono text-[1.75rem] leading-tight font-medium tracking-[-0.02em] tabular-nums " +
                                textCls
                              }
                            >
                              {val.text}
                            </span>
                          ) : val.kind === "status" ? (
                            <StatusStamp label={val.text} band={isLight ? "L" : "B"} />
                          ) : val.kind === "placeholder" ? (
                            <span className={"font-mono text-[0.8125rem] leading-relaxed " + labelCls}>
                              <span aria-hidden="true" className="mr-1.5">—</span>
                              {val.text}
                            </span>
                          ) : (
                            <span className={"text-base leading-relaxed " + textCls}>{val.text}</span>
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>

                <div className={"mt-6 flex flex-col gap-3 border-t pt-6 " + ruleCls}>
                  <Link
                    href={col.href}
                    className={
                      "group inline-flex min-h-11 items-center gap-2 text-base font-medium underline underline-offset-4 " +
                      (isLight
                        ? "text-ink decoration-[rgba(10,18,34,0.35)] hover:text-blue-deep"
                        : "text-titanium-light decoration-white/30 hover:text-blue-bright")
                    }
                  >
                    <span>{col.viewLabel}</span>
                    <Arrow />
                  </Link>
                  <ButtonLink
                    href={col.cta.href}
                    variant={isLight ? "secondary-light" : "secondary"}
                    className="min-h-[52px] w-full"
                  >
                    {col.cta.label}
                  </ButtonLink>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footnote */}
      <div className="mt-8 flex flex-col gap-4 border-t border-[rgba(10,18,34,0.14)] pt-5 md:flex-row md:items-center md:justify-between">
        <p className={"max-w-[68ch] text-[0.8125rem] leading-relaxed " + labelCls}>
          Thrust classes describe the class each programme is being developed for. They are not validated performance
          figures. Detailed specifications will be published only after validation.
        </p>
        {showDetailLink ? (
          <Link
            href="/engines#matrix"
            className={
              "group inline-flex min-h-11 shrink-0 items-center gap-2 text-[0.9375rem] font-medium underline underline-offset-4 " +
              (isLight
                ? "text-blue-deep decoration-blue-deep/40 hover:decoration-blue-deep"
                : "text-titanium-light decoration-white/30 hover:text-blue-bright")
            }
          >
            <span>Compare programmes in detail</span>
            <Arrow />
          </Link>
        ) : null}
      </div>
    </div>
  );
}