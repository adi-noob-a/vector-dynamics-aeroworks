import Image from "next/image";
import { PropulsionDiagramMobile } from "@/components/propulsion-diagram-mobile";
import { Section } from "@/components/section";
import { CtaBand, PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { siteImages } from "@/lib/products";

export const metadata = pageMetadata({
  title: "Engineering",
  description:
    "How Vector Dynamics Aeroworks approaches gas turbine and engine control unit engineering — developing propulsion and control as one system.",
  path: "/engineering",
});

const capabilities = [
  {
    title: "Propulsion design",
    body: "Thermodynamic cycle, turbomachinery and combustion for compact jet engines.",
  },
  {
    title: "Mechanical design & control",
    body: "Rotating assemblies and structures, with engine control units built alongside.",
  },
  {
    title: "Test planning",
    body: "Planning how each prototype is instrumented and measured.",
  },
] as const;

export default function EngineeringPage() {
  return (
    <>
      <PageHeader
        compact
        label="Engineering"
        title="Engineering for small jet propulsion."
        lead="We develop the gas turbine and its control electronics as one system."
      />

      {/* Propulsion architecture diagram */}
      <Section band="B" eyebrow="Propulsion architecture" compact>
        <div className="rounded-sm border border-white/10 bg-graphite-card p-4 md:p-6">
          <div className="hidden md:block">
            <Image
              src={siteImages.propulsionArchitecture.src}
              alt={siteImages.propulsionArchitecture.alt}
              width={siteImages.propulsionArchitecture.width}
              height={siteImages.propulsionArchitecture.height}
              unoptimized
              priority
              className="mx-auto max-h-[340px] w-auto"
            />
          </div>
          <div className="max-h-[420px] overflow-y-auto md:hidden">
            <PropulsionDiagramMobile />
          </div>
        </div>
        <p className="mt-2 font-mono text-[0.75rem] text-ice">
          {siteImages.propulsionArchitecture.caption}
        </p>
      </Section>

      {/* 3 capability cards */}
      <Section band="A" eyebrow="Core disciplines" compact>
        <div className="grid gap-5 md:grid-cols-3">
          {capabilities.map((c) => (
            <article
              key={c.title}
              className="rounded-sm border border-white/10 bg-graphite-card p-5"
            >
              <h2 className="type-h3 text-titanium-light">{c.title}</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-titanium">
                {c.body}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-4 font-mono text-[0.75rem] text-ice">
          Specifications are published only after they are measured and validated.
        </p>
      </Section>

      <CtaBand
        title="Exploring an engineering collaboration?"
        body="Speak directly with our team about integration, control or evaluation. B2B technical enquiries only."
        href="/contact"
        label="Make an Enquiry"
      />
    </>
  );
}
