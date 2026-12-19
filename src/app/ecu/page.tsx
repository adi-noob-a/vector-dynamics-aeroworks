import Link from "next/link";
import { EcuDiagramMobile } from "@/components/ecu-diagram-mobile";
import { EngagementPath } from "@/components/engagement-path";
import { MediaPlate } from "@/components/media-plate";
import { Section } from "@/components/section";
import { Arrow, ButtonLink, CtaBand, PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { ecuOfferings, siteImages } from "@/lib/products";

export const metadata = pageMetadata({
  title: "Engine control units (ECU)",
  description:
    "Engine-specific ECUs, configurable ECU platforms and custom ECU development for mini jet engines and propulsion systems, from Vector Dynamics Aeroworks.",
  path: "/ecu",
});

const metaStrip = [
  { key: "01", value: "Engine-specific" },
  { key: "02", value: "Configurable" },
  { key: "03", value: "Custom" },
  { key: "Stage", value: "In development" },
] as const;

const ecuStages = [
  { index: "01", t: "Requirements", d: "We start with your engine, platform and operating requirements." },
  { index: "02", t: "Proposal", d: "An honest proposal on scope, approach and what is realistic." },
  { index: "03", t: "Development", d: "Hardware and firmware development, with a validation plan agreed as part of the engagement." },
  { index: "04", t: "Integration", d: "Support while the controller is integrated with your engine." },
] as const;

export default function EcuPage() {
  return (
    <>
      <PageHeader
        label="Engine control units"
        title="Engine control, matched to the engine."
        lead="We are developing engine control units for our own engine programmes and for propulsion developers. Choose an engine-specific solution, a configurable platform or fully custom development."
        stamp="ECU · In development"
        metaStrip={metaStrip}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <ButtonLink href="/contact?product=ecu" className="w-full sm:w-auto">
            Discuss an ECU requirement
          </ButtonLink>
          <ButtonLink href="#ecu-offerings" variant="secondary" className="w-full sm:w-auto">
            See the three options
          </ButtonLink>
        </div>
      </PageHeader>

      {/* § 01 Overview (Band A) */}
      <Section band="A" index="01" label="Overview" meta="Control hardware & firmware">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <MediaPlate
              src={siteImages.ecu.src}
              alt={siteImages.ecu.alt}
              width={siteImages.ecu.width}
              height={siteImages.ecu.height}
              fig="FIG. 04"
              subject="ECU"
              caption={siteImages.ecu.caption}
              ratio="aspect-[4/3]"
              sizes="(min-width: 1024px) 58vw, 100vw"
              priority
              stamp="In development"
              band="A"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="dossier-label text-ice">Scope</p>
            <h2 className="type-h2 mt-3 text-titanium-light">
              Three ways to work with us on engine control.
            </h2>
            <p className="type-lead mt-5 text-titanium">
              Whether you need a controller developed for one engine, a platform that can be configured, or a bespoke
              development programme, we start from your engine and your requirements.
            </p>
            <div className="mt-7">
              <Link
                href="/engines#matrix"
                className="group inline-flex min-h-11 items-center gap-2 text-base font-medium text-titanium-light underline decoration-white/30 underline-offset-4 transition-colors hover:text-blue-bright hover:decoration-blue-bright"
              >
                <span>Compare with AS-100 &amp; AS-20</span>
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* § 02 Options (Band B) — 3 large 12-col index rows */}
      <Section id="ecu-offerings" band="B" index="02" label="ECU offerings" meta="01 · 02 · 03">
        <div className="divide-y divide-white/[0.12] border-y border-white/[0.12]">
          {ecuOfferings.map((o) => (
            <article
              key={o.id}
              id={o.id}
              className="grid scroll-mt-24 gap-6 py-9 lg:grid-cols-12 lg:items-start lg:gap-8 lg:py-11"
            >
              <div className="lg:col-span-1">
                <span className="mono-index text-blue-bright">{o.index}</span>
              </div>
              <div className="lg:col-span-5">
                <h2 className="type-h3 text-titanium-light">{o.title}</h2>
                <p className="mt-3 max-w-[48ch] text-[0.95rem] leading-relaxed text-titanium">{o.body}</p>
              </div>
              <ul className="space-y-2.5 text-[0.9375rem] text-titanium lg:col-span-4">
                {o.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <span className="mt-3 h-px w-3 shrink-0 bg-blue-bright" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="lg:col-span-2 lg:flex lg:justify-end">
                <Link
                  href={"/contact?product=" + o.id}
                  className="group inline-flex min-h-11 items-center gap-2 font-mono text-[0.875rem] font-medium text-titanium-light underline decoration-white/30 underline-offset-4 transition-colors hover:text-blue-bright hover:decoration-blue-bright"
                >
                  <span>Enquire</span>
                  <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-[68ch] text-sm leading-relaxed text-ice">
          Our ECU offerings are under active development. Availability, capabilities and specifications are discussed
          for each enquiry rather than published as fixed figures.
        </p>
      </Section>

      {/* § 03 Architecture (Band A) */}
      <Section band="A" index="03" label="What an ECU does" meta="Illustrative block diagram">
        <div className="max-w-[58ch]">
          <h2 className="type-h2 text-titanium-light">Sensors in, control decisions out.</h2>
          <p className="type-lead mt-4 text-titanium">
            A generic view of how an engine control unit connects sensors, control logic and actuators. It is an
            illustration of the architecture, not a specification of our products.
          </p>
        </div>

        <div className="mt-10 hidden md:block">
          <MediaPlate
            src={siteImages.ecuArchitecture.src}
            alt={siteImages.ecuArchitecture.alt}
            width={siteImages.ecuArchitecture.width}
            height={siteImages.ecuArchitecture.height}
            fig="FIG. 05"
            caption={siteImages.ecuArchitecture.caption}
            ratio=""
            unoptimized
            fade={false}
            band="A"
          />
        </div>
        <div className="mt-8">
          <EcuDiagramMobile />
        </div>
      </Section>

      {/* § 04 Engagement (Band B) */}
      <Section band="B" index="04" label="How an engagement works" meta="From requirement to integration">
        <div className="max-w-[56ch]">
          <h2 className="type-h2 text-titanium-light">From requirement to integrated controller.</h2>
        </div>
        <div className="mt-10">
          <EngagementPath
            band="B"
            compact
            ctaHref="/contact?product=ecu"
            ctaLabel="Discuss an ECU requirement"
          />
        </div>

        <div className="mt-14 border-t border-white/[0.12] pt-10">
          <p className="dossier-label text-ice">
            ECU engagement detail · Requirements → Proposal → Development → Integration
          </p>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ecuStages.map((s) => (
              <li key={s.index} className="border-t border-white/[0.12] pt-5">
                <span className="mono-index text-blue-bright">{s.index}</span>
                <h3 className="mt-3 text-lg font-medium text-titanium-light">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-titanium">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <CtaBand
        title="Need an engine control unit?"
        body="Tell us about the engine you need to control and how it will be used."
        href="/contact?product=ecu"
        label="Discuss an ECU"
      />
    </>
  );
}
