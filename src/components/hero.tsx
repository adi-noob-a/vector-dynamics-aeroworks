import Link from "next/link";
import { siteImages } from "@/lib/products";
import { ButtonLink } from "./ui";
import { StatusStamp } from "./status-stamp";

const programmeIndex = [
  {
    code: "01",
    name: "AS-100",
    figure: "1,000 N class",
    descriptor: "Mini jet engine · Prototype",
    href: "/engines/as-100",
  },
  {
    code: "02",
    name: "AS-20",
    figure: "190 N class",
    descriptor: "Mini jet engine · Prototype",
    href: "/engines/as-20",
  },
  {
    code: "03",
    name: "ECU",
    figure: "Engine control",
    descriptor: "Engine-specific · Configurable · Custom",
    href: "/ecu",
  },
] as const;

export function HeroCopy() {
  return (
    <div className="relative flex min-h-[auto] flex-col justify-between lg:min-h-[calc(100svh-72px)]">
      {/* Main hero content — visible immediately in SSR HTML (opacity: 1) for fast LCP */}
      <div className="container-x flex flex-1 flex-col justify-center pt-14 pb-12 lg:py-20">
        <div className="max-w-[54rem]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="dossier-label text-blue">§ 00</span>
            <span className="dossier-label text-ice">
              Indian aerospace propulsion · Ranchi, India
            </span>
          </div>

          <h1 className="type-hero mt-6 max-w-[14ch] text-titanium-light">
            Powering India&rsquo;s Next Generation of Unmanned Flight.
          </h1>

          <p className="type-lead mt-6 max-w-[46ch] text-titanium">
            Developing indigenous propulsion technologies and engine control systems for the future of aerospace.
          </p>

          <div className="mt-6">
            <StatusStamp label="Prototype · In development" band="A" />
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <ButtonLink href="/engines" className="w-full sm:w-auto">
              Explore our engines
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" className="w-full sm:w-auto">
              Make an enquiry
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Caption above Programme Index */}
      <div className="container-x pb-3 text-right">
        <p className="font-mono text-[0.75rem] tracking-[0.04em] text-ice">
          {siteImages.heroBg.caption}
        </p>
      </div>

      {/* Programme Index (replaces floating thrust strip) */}
      <div className="w-full border-t border-white/[0.12] bg-midnight/90">
        <div className="container-x">
          <ul className="grid divide-y divide-white/[0.10] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {programmeIndex.map((item, idx) => (
              <li key={item.code}>
                <Link
                  href={item.href}
                  className={
                    "group flex min-h-16 items-center justify-between gap-4 py-4 transition-colors duration-200 hover:bg-white/[0.04] lg:flex-col lg:items-stretch lg:gap-2 lg:px-6 lg:py-6" +
                    (idx === 0 ? " lg:pl-0" : "") +
                    (idx === programmeIndex.length - 1 ? " lg:pr-0" : "")
                  }
                >
                  <div className="flex items-center gap-4 lg:justify-between">
                    <span className="mono-index text-blue">
                      {item.code} · {item.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden font-mono text-sm text-titanium-light transition-transform duration-200 group-hover:translate-x-1 lg:inline"
                    >
                      →
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col lg:flex-none">
                    <span className="font-mono text-[1.125rem] font-medium tracking-[-0.02em] text-titanium-light tabular-nums lg:text-[1.5rem]">
                      {item.figure}
                    </span>
                    <span className="mt-0.5 text-[0.8125rem] text-ice">
                      {item.descriptor}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm text-titanium-light transition-transform duration-200 group-hover:translate-x-1 lg:hidden"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
