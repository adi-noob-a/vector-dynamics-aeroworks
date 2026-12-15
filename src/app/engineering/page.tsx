import { pageMetadata } from "@/lib/metadata";
import { Reveal } from "@/components/reveal";
import { Figure } from "@/components/product-media";
import { siteImages } from "@/lib/products";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Engineering",
  description: "How Vector Dynamics Aeroworks approaches mini jet engine and engine control development: disciplines, R&D method and our policy on publishing only validated data.",
  path: "/engineering",
});

const disciplines = [
  { t: "Thermodynamic cycle design", d: "Defining the engine cycle that a thrust class and application call for." },
  { t: "Turbomachinery", d: "Compressor and turbine aerodynamics for compact, high-speed rotating machinery." },
  { t: "Combustion", d: "Combustor design for stable, efficient burning in a small volume." },
  { t: "Mechanical and structural design", d: "Rotor assemblies, bearings, casings and structures designed with manufacture in mind." },
  { t: "Control electronics and firmware", d: "Engine control units developed alongside the engines they run." },
  { t: "Test and instrumentation", d: "Planning how each prototype is instrumented and measured." },
];

export default function EngineeringPage() {
  return (
    <>
      <PageHero
        eyebrow="Engineering"
        title="Precise engineering, honestly reported."
        lead="Compact jet engines leave little room for error. Our work combines gas turbine design with the control electronics that run the engine, developed as one system."
      />
      <section className="container-x py-20">
        <Figure image={siteImages.engineSchematic} scrollOnMobile />
      </section>
      <section className="container-x pb-24">
        <SectionHeading eyebrow="Disciplines" title="What our engine programmes draw on." />
        <div className="mt-14 grid gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((d, i) => (
            <Reveal key={d.t} delay={i * 0.05} className="bg-midnight">
              <div className="h-full p-8">
                <span className="font-mono text-xs text-electric-soft">{"0" + (i + 1)}</span>
                <h3 className="display mt-5 text-lg font-medium">{d.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{d.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="border-y border-white/[0.06] bg-navy">
        <div className="container-x grid gap-6 py-20 md:grid-cols-2">
          <Figure image={siteImages.machining} aspect="aspect-[16/9]" sizes="(min-width: 768px) 560px, 100vw" />
          <Figure image={siteImages.airflow} aspect="aspect-[16/9]" sizes="(min-width: 768px) 560px, 100vw" />
        </div>
      </section>
      <section className="border-b border-white/[0.06]">
        <div className="container-x grid gap-12 py-24 lg:grid-cols-2">
          <SectionHeading eyebrow="Our data policy" title="Why there is no spec sheet here yet." />
          <div className="space-y-6 text-lg leading-relaxed text-titanium">
            <p>Our engines are in prototype development. Figures such as fuel consumption, mass, dimensions and performance will be published once they have been measured on hardware and validated.</p>
            <p>Until then, we would rather give you an honest answer to a direct question than a polished number we cannot yet support. If you need specific information for an evaluation, ask us.</p>
          </div>
        </div>
      </section>
      <CtaBand title="Talk to our engineers." href="/contact?product=engineering" label="Start a conversation" body="Discuss integration questions, collaboration or a specific propulsion requirement." />
    </>
  );
}
