import { IndexRow } from "@/components/index-row";
import { MediaPlate } from "@/components/media-plate";
import { PropulsionDiagramMobile } from "@/components/propulsion-diagram-mobile";
import { Section } from "@/components/section";
import { ButtonLink, CtaBand, PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { siteImages } from "@/lib/products";

export const metadata = pageMetadata({
  title: "Engineering",
  description:
    "How Vector Dynamics Aeroworks approaches mini jet engine and engine control development: disciplines, R&D method and our policy on publishing only validated data.",
  path: "/engineering",
});

const disciplines = [
  {
    index: "01",
    t: "Thermodynamic cycle design",
    d: "Working out the engine cycle that a thrust class and application call for.",
  },
  {
    index: "02",
    t: "Turbomachinery",
    d: "Our approach covers compressor and turbine aerodynamics for compact, high-speed rotating machinery.",
  },
  {
    index: "03",
    t: "Combustion",
    d: "We are working on combustor design for stable burning in a small volume.",
  },
  {
    index: "04",
    t: "Mechanical and structural design",
    d: "Rotor assemblies, bearings, casings and structures, designed with manufacture in mind.",
  },
  {
    index: "05",
    t: "Control electronics and firmware",
    d: "We are building engine control units alongside the engines they will run.",
  },
  {
    index: "06",
    t: "Test planning",
    d: "Our development approach includes planning how each prototype will be instrumented and measured.",
  },
] as const;

export default function EngineeringPage() {
  return (
    <>
      <PageHeader
        label="Engineering"
        title="Precise engineering, honestly reported."
        lead="Compact jet engines leave little room for error. Our development approach treats the gas turbine and the control electronics that run it as one system."
      >
        <div className="mt-8">
          <ButtonLink href="/contact?product=engineering" className="w-full sm:w-auto">
            Start a conversation
          </ButtonLink>
        </div>
      </PageHeader>

      {/* § 01 Architecture (Band A) — desktop wide SVG, mobile vertical stacked flow */}
      <Section
        band="A"
        index="01"
        label="Propulsion architecture"
        meta="Gas path & closed-loop ECU"
      >
        <div className="hidden md:block">
          <MediaPlate
            src={siteImages.propulsionArchitecture.src}
            alt={siteImages.propulsionArchitecture.alt}
            width={siteImages.propulsionArchitecture.width}
            height={siteImages.propulsionArchitecture.height}
            fig="FIG. 01"
            caption={siteImages.propulsionArchitecture.caption}
            ratio=""
            unoptimized
            fade={false}
            band="A"
          />
        </div>
        <PropulsionDiagramMobile />
      </Section>

      {/* § 02 Disciplines (Band B) — hairline index list */}
      <Section
        band="B"
        index="02"
        label="Disciplines"
        meta="Development scope"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="dossier-label text-ice">Core work</p>
            <h2 className="type-h2 mt-3 text-titanium-light">
              What our development approach covers.
            </h2>
          </div>
          <div className="border-b border-white/[0.12] lg:col-span-9">
            {disciplines.map((d) => (
              <IndexRow
                key={d.index}
                index={d.index}
                title={d.t}
                body={d.d}
                band="B"
              />
            ))}
          </div>
        </div>
      </Section>

      {/* § 03 Editorial plates (Band A) — asymmetric 8/4 desktop, stacked 3:2 mobile */}
      <Section
        band="A"
        index="03"
        label="Engineering studies"
        meta="Illustrative imagery"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <MediaPlate
              src={siteImages.machining.src}
              alt={siteImages.machining.alt}
              width={siteImages.machining.width}
              height={siteImages.machining.height}
              fig="FIG. 05"
              caption={siteImages.machining.caption}
              ratio="aspect-[3/2]"
              sizes="(min-width: 1024px) 66vw, 100vw"
              band="A"
            />
          </div>
          <div className="lg:col-span-4">
            <MediaPlate
              src={siteImages.airflow.src}
              alt={siteImages.airflow.alt}
              width={siteImages.airflow.width}
              height={siteImages.airflow.height}
              fig="FIG. 06"
              caption={siteImages.airflow.caption}
              ratio="aspect-[3/2] lg:aspect-[3/4]"
              focal="object-[60%_center]"
              sizes="(min-width: 1024px) 33vw, 100vw"
              band="A"
            />
          </div>
        </div>
      </Section>

      {/* § 04 Data policy (Band L — Titanium light) */}
      <Section
        band="L"
        index="04"
        label="Our data policy"
        meta="Validated figures only"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-h2 text-ink">Why there is no spec sheet here yet.</h2>
          </div>
          <div className="space-y-6 text-[1.0625rem] leading-relaxed text-ink lg:col-span-7 lg:col-start-6">
            <p className="max-w-[66ch]">
              Our engines are in prototype development. Figures such as fuel consumption, mass, dimensions and
              performance will be published once they have been measured on hardware and validated.
            </p>
            <p className="max-w-[66ch]">
              Until then, we would rather give you an honest answer to a direct question than a polished number we
              cannot yet support. If you need specific information for an evaluation, ask us.
            </p>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Talk to our team."
        href="/contact?product=engineering"
        label="Start a conversation"
        body="Discuss integration questions, collaboration or a specific propulsion requirement."
      />
    </>
  );
}
