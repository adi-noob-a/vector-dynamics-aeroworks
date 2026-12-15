import { pageMetadata } from "@/lib/metadata";
import { ecuOfferings } from "@/lib/products";
import { Reveal } from "@/components/reveal";
import Image from "next/image";
import { Caption, Figure, ProtoChip } from "@/components/product-media";
import { siteImages } from "@/lib/products";
import { EcuDiagramMobile } from "@/components/ecu-diagram-mobile";
import { ButtonLink, CtaBand, PageHero, SectionHeading } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Engine control units (ECU)",
  description: "Engine-specific ECUs, configurable ECU platforms and custom ECU development for mini jet engines and propulsion systems, from Vector Dynamics Aeroworks.",
  path: "/ecu",
});

const steps = [
  { t: "Requirements", d: "We start with your engine, platform and operating requirements." },
  { t: "Proposal", d: "An honest proposal on scope, approach and what is realistic." },
  { t: "Development", d: "Hardware and firmware development, with a validation plan agreed as part of the engagement." },
  { t: "Integration", d: "Support while the controller is integrated with your engine." },
];

export default function EcuPage() {
  return (
    <>
      <PageHero
        eyebrow="Engine control units"
        title="Engine control, matched to the engine."
        lead="We are developing engine control units for our own engine programmes and for propulsion developers. Choose an engine-specific solution, a configurable platform or fully custom development."
      >
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <ButtonLink href="/contact?product=ecu">Discuss an ECU requirement</ButtonLink>
          <ButtonLink href="#ecu-offerings" variant="ghost">See the three options</ButtonLink>
        </div>
      </PageHero>
      <section className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:items-center">
        <figure className="lg:col-span-7">
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-line bg-navy">
            <Image src={siteImages.ecu.src} alt={siteImages.ecu.alt} fill sizes="(min-width: 1024px) 660px, 100vw" className="object-cover" />
            <ProtoChip className="absolute top-4 left-4" />
          </div>
          <figcaption className="mt-3"><Caption>{siteImages.ecu.caption}</Caption></figcaption>
        </figure>
        <div className="lg:col-span-5">
          <p className="eyebrow">Overview</p>
          <h2 className="display mt-5 text-3xl leading-tight font-medium">Three ways to work with us on engine control.</h2>
          <p className="mt-5 text-muted">Whether you need a controller developed for one engine, a platform that can be configured, or a bespoke development programme, we start from your engine and your requirements.</p>
        </div>
      </section>
      <section id="ecu-offerings" className="container-x scroll-mt-28 pb-20">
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
      <section className="border-t border-white/[0.06] bg-navy">
        <div className="container-x py-20">
          <SectionHeading eyebrow="What an ECU does" title="Sensors in, control decisions out." lead="A generic view of how an engine control unit connects sensors, control logic and actuators. It is an illustration of the architecture, not a specification of our products." />
          <Figure image={siteImages.ecuArchitecture} className="mt-12 hidden md:block" />
          <div className="mt-10"><EcuDiagramMobile /></div>
        </div>
      </section>
      <section className="border-t border-white/[0.06]">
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
