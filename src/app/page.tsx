import Link from "next/link";
import { HeroCopy } from "@/components/hero";
import { TurbineDisc } from "@/components/turbine-disc";
import { EngineSchematic } from "@/components/engine-schematic";
import { Reveal } from "@/components/reveal";
import { Arrow, ButtonLink, CtaBand, SectionHeading, StatusPill } from "@/components/ui";
import { MediaBadge } from "@/components/product-media";
import { ecuOfferings, engines } from "@/lib/products";

const capabilities = [
  { title: "Gas turbine design", body: "Cycle, turbomachinery and combustion design for compact jet engines." },
  { title: "Mechanical engineering", body: "Rotating assemblies, casings and structures designed for manufacture." },
  { title: "Control electronics", body: "Engine control hardware and firmware developed alongside the engines." },
  { title: "Integration support", body: "Working with platform teams on how propulsion fits the airframe." },
];

const approach = [
  { step: "01", title: "Model", body: "Design decisions start with analysis, not assumptions." },
  { step: "02", title: "Build", body: "Prototype hardware to test what the models predict." },
  { step: "03", title: "Measure", body: "Instrumented testing to establish real performance." },
  { step: "04", title: "Publish", body: "Specifications released only after they are measured and validated." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_75%_40%,#0f1b31_0%,#060a13_70%)]" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden="true" />
        <HeroCopy disc={<TurbineDisc className="h-auto w-full" />} />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" aria-hidden="true" />
        <p className="absolute right-5 bottom-5 hidden font-mono text-[0.62rem] tracking-[0.18em] text-muted/80 uppercase md:block">
          Illustrative graphic
        </p>
      </section>

      {/* PHILOSOPHY STRIP */}
      <section aria-label="Our philosophy" className="border-b border-white/[0.06] bg-graphite/50">
        <div className="container-x grid gap-px py-0 sm:grid-cols-3">
          {["Big vision.", "Precise engineering.", "Honest product claims."].map((t, i) => (
            <p
              key={t}
              className={
                "display py-7 text-lg font-medium sm:py-9 sm:text-xl " +
                (i > 0 ? "border-t border-white/[0.06] sm:border-t-0 sm:border-l sm:pl-8" : "")
              }
            >
              <span className="mr-3 font-mono text-xs text-electric-soft">{"0" + (i + 1)}</span>
              {t}
            </p>
          ))}
        </div>
      </section>

      {/* ENGINES */}
      <section className="container-x py-24 md:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Engine programmes"
            title="Two mini jet engines. One clear purpose."
            lead="AS-100 and AS-20 are mini jet engine development programmes for unmanned flight. Both are in prototype development, and we say so plainly."
          />
        </Reveal>
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {engines.map((e, i) => (
            <Reveal key={e.slug} delay={i * 0.1}>
              <Link
                href={"/engines/" + e.slug}
                className="group relative flex h-full flex-col overflow-hidden border border-white/[0.08] bg-gradient-to-b from-navy to-midnight p-8 transition-colors hover:border-electric/50 md:p-10"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="display text-4xl font-semibold md:text-5xl">{e.name}</h3>
                    <p className="mt-3 font-mono text-sm text-electric-soft">{e.thrustClass} thrust class</p>
                  </div>
                  <StatusPill />
                </div>
                <div className="my-8 grid-bg border border-white/[0.05] px-2 py-4">
                  <EngineSchematic variant={e.slug} idPrefix={"home-" + e.slug} labels={false} className="w-full" />
                </div>
                <p className="text-muted">{e.summary}</p>
                <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/[0.06] pt-6">
                  <MediaBadge>Illustrative concept</MediaBadge>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-silver">
                    View programme <Arrow />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ECU */}
      <section className="relative border-y border-white/[0.06] bg-navy/60">
        <div className="container-x grid gap-16 py-24 md:py-32 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Engine control systems"
              title="The intelligence behind the engine."
              lead="An engine is only as good as the system that controls it. We develop engine control units for our own programmes and for propulsion developers who need control electronics matched to their engines."
            />
            <ButtonLink href="/ecu" variant="ghost" className="mt-10">
              Engine control units
            </ButtonLink>
          </Reveal>
          <div className="lg:col-span-7">
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {ecuOfferings.map((o, i) => (
                <Reveal key={o.id} delay={i * 0.08}>
                  <li className="grid gap-3 py-8 sm:grid-cols-[4rem_1fr]">
                    <span className="font-mono text-sm text-electric-soft">{o.index}</span>
                    <div>
                      <h3 className="display text-xl font-medium">{o.title}</h3>
                      <p className="mt-3 text-muted">{o.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="container-x py-24 md:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Engineering capabilities"
            title="Propulsion and control, developed together."
            lead="Our work spans the engine and the electronics that run it, so the two are designed to work together from the start."
          />
        </Reveal>
        <div className="mt-16 grid gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06} className="bg-midnight">
              <div className="h-full p-8">
                <span className="font-mono text-xs text-muted">{"0" + (i + 1)}</span>
                <h3 className="display mt-6 text-lg font-medium">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <ButtonLink href="/engineering" variant="ghost">
            Our engineering
          </ButtonLink>
        </div>
      </section>

      {/* R&D APPROACH */}
      <section className="border-y border-white/[0.06] bg-graphite/50">
        <div className="container-x py-24 md:py-32">
          <Reveal>
            <SectionHeading
              eyebrow="R&D approach"
              title="We publish what we have measured. Nothing more."
              lead="You will not find invented figures on this website. Performance data is released as each programme moves through validation."
            />
          </Reveal>
          <ol className="mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            {approach.map((a, i) => (
              <Reveal key={a.step} delay={i * 0.08}>
                <li className="relative border-t border-white/15 pt-8">
                  <span className="absolute -top-px left-0 h-px w-12 bg-electric" aria-hidden="true" />
                  <span className="font-mono text-xs text-electric-soft">{a.step}</span>
                  <h3 className="display mt-4 text-2xl font-medium">{a.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{a.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* VISION */}
      <section className="relative overflow-hidden">
        <div className="absolute top-0 left-[-20%] h-[40rem] w-[40rem] rounded-full bg-electric/[0.07] blur-[140px]" aria-hidden="true" />
        <div className="container-x relative grid gap-16 py-24 md:py-32 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="eyebrow">Indian aerospace vision</p>
            <h2 className="display mt-5 text-3xl leading-[1.1] font-medium md:text-5xl">
              Built in India, for the future of Indian flight.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              We want to contribute to India&rsquo;s indigenous aerospace capabilities: first through propulsion
              and engine control, and in the long term through complete Indian-made drones.
            </p>
            <ButtonLink href="/about" variant="ghost" className="mt-10">
              About the company
            </ButtonLink>
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="relative space-y-0 border-l border-white/15 pl-8">
              {[
                { t: "Engines", d: "Mini jet engine programmes: AS-100 and AS-20.", now: true },
                { t: "Propulsion systems", d: "Engines and control units delivered as integrated propulsion.", now: false },
                { t: "Complete Indian-made drones", d: "Our long-term ambition.", now: false },
              ].map((s) => (
                <li key={s.t} className="relative pb-10 last:pb-0">
                  <span
                    className={
                      "absolute top-1.5 -left-[2.3rem] h-3 w-3 rounded-full border " +
                      (s.now ? "border-electric bg-electric" : "border-white/30 bg-midnight")
                    }
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase">
                    {s.now ? "Where we are now" : "Long-term vision"}
                  </p>
                  <h3 className="display mt-2 text-2xl font-medium">{s.t}</h3>
                  <p className="mt-2 text-muted">{s.d}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
