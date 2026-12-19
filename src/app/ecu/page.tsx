import Link from "next/link";
import { MediaPlate } from "@/components/media-plate";
import { Section } from "@/components/section";
import { StatusStamp } from "@/components/status-stamp";
import { Arrow, ButtonLink, CtaBand } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { ecuOfferings, siteImages } from "@/lib/products";

export const metadata = pageMetadata({
  title: "Engine control units (ECU)",
  description:
    "Engine-specific ECU solutions, configurable control platforms and custom ECU development from Vector Dynamics Aeroworks.",
  path: "/ecu",
});

export default function EcuPage() {
  return (
    <>
      {/* 2-col split header */}
      <header className="band-a">
        <div className="container-x pt-7 pb-8 md:pt-10 md:pb-12">
          <div className="grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-6">
              <MediaPlate
                src={siteImages.ecu.src}
                alt={siteImages.ecu.alt}
                width={siteImages.ecu.width}
                height={siteImages.ecu.height}
                caption={siteImages.ecu.caption}
                ratio="aspect-[16/10]"
                maxHeight="max-h-[220px] md:max-h-[360px]"
                sizes="(min-width: 1024px) 48vw, 100vw"
                priority
                band="A"
              />
            </div>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="eyebrow md:text-xs text-ice">Engine control units</p>
                <StatusStamp label="ECU · In development" band="A" />
              </div>

              <h1 className="type-page-h1 mt-4 text-titanium-light">
                Engine control, matched to the engine.
              </h1>

              <p className="type-lead mt-3 max-w-[52ch] text-titanium">
                Engine-specific, configurable or custom control units for our engine programmes and propulsion developers.
              </p>

              <div className="mt-6">
                <ButtonLink href="/contact?product=ecu" className="w-full sm:w-auto">
                  Discuss an ECU requirement
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 3 ECU options in one row */}
      <Section id="ecu-offerings" band="B" eyebrow="ECU options" compact>
        <div className="grid gap-5 md:grid-cols-3">
          {ecuOfferings.map((o) => (
            <article
              key={o.id}
              id={o.id}
              className="flex scroll-mt-24 flex-col rounded-sm border border-white/10 bg-graphite-card p-5"
            >
              <h2 className="type-h3 text-titanium-light">{o.title}</h2>
              <p className="mt-2.5 flex-1 text-[0.9375rem] leading-relaxed text-titanium">
                {o.body}
              </p>
              <div className="mt-4 border-t border-white/[0.08] pt-3">
                <Link
                  href={"/contact?product=" + o.id}
                  className="group inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-titanium-light transition-colors hover:text-blue-bright"
                >
                  <span>Enquire</span>
                  <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 font-mono text-[0.75rem] text-ice">
          Availability and specifications are discussed for each enquiry.
        </p>
      </Section>

      <CtaBand
        title="Working on a propulsion system that needs control?"
        body="Tell us about your engine and control requirements. B2B technical enquiries only."
        href="/contact?product=ecu"
        label="Discuss an ECU requirement"
      />
    </>
  );
}
