import { pageMetadata } from "@/lib/metadata";
import { ecuOfferings } from "@/lib/products";
import { Reveal } from "@/components/reveal";
import { ButtonLink, CtaBand, PageHero, SectionHeading } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Engine control units (ECU)",
  description: "Engine-specific ECUs, configurable ECU platforms and custom ECU development for mini jet engines and propulsion systems, from Vector Dynamics Aeroworks.",
  path: "/ecu",
});

const steps = [
  { t: "Requirements", d: "We start with your engine, platform and operating requirements." },
  { t: "Proposal", d: "An honest proposal on scope, approach and what is realistic." },
  { t: "Development", d: "Hardware and firmware development with bench validation." },
  { t: "Integration", d: "Support while the controller is integrated with your engine." },
];

export default function EcuPage() {
  return (
    <>
      <PageHero
        eyebrow="Engine control units"
        title="Engine control, matched to the engine."
        lead="We develop engine control units for our own engine programmes and for propulsion developers. Choose an engine-specific solution, a configurable platform or fully custom development."
      />
      <section className="container-x py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {ecuOfferings.map((o, i) => (
            <Reveal key={o.id} delay={i * 0.08}>
              <article id={o.id} className="flex h-full scroll-mt-28 flex-col border border-white/[0.08] bg-gradient-to-b from-navy to-midnight p-8">
                <span className="font-mono text-sm text-electric-soft">{o.index}</span>
                <h2 className="display mt-6 text-2xl font-medium">{o.title}</h2>
                <p className="mt-4 text-muted">{o.body}</p>
                <ul className="mt-8 space-y-3 border-t border-white/[0.08] pt-6 text-sm">
                  {o.points.map((p) => (
                    <li key={p} className="flex gap-3"><span className="mt-2 h-px w-3 shrink-0 bg-electric" aria-hidden="true" />{p}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-10">
                  <ButtonLink href={"/contact?product=" + o.id} variant="ghost" className="w-full">Enquire</ButtonLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted">
          Our ECU offerings are under active development. Availability, capabilities and specifications are discussed for each enquiry rather than published as fixed figures.
        </p>
      </section>
      <section className="border-t border-white/[0.06] bg-graphite/50">
        <div className="container-x py-24">
          <SectionHeading eyebrow="How an engagement works" title="From requirement to integrated controller." />
          <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((p, i) => (
              <li key={p.t} className="relative border-t border-white/15 pt-8">
                <span className="absolute -top-px left-0 h-px w-12 bg-electric" aria-hidden="true" />
                <span className="font-mono text-xs text-electric-soft">{"0" + (i + 1)}</span>
                <h3 className="display mt-4 text-xl font-medium">{p.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title="Need an engine control unit?" body="Tell us about the engine you need to control and how it will be used." href="/contact?product=ecu" label="Discuss an ECU" />
    </>
  );
}
