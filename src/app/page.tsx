import Image from "next/image";
import Link from "next/link";
import { HeroCopy } from "@/components/hero";
import { HeroBackground } from "@/components/hero-background";
import { ThrustStrip } from "@/components/thrust-strip";
import { Reveal } from "@/components/reveal";
import { Arrow, ButtonLink, CtaBand, SectionHeading, StatusPill } from "@/components/ui";
import { Caption, Figure, ProductMedia } from "@/components/product-media";
import { ecuOfferings, engines, siteImages } from "@/lib/products";

const capabilities = [
  { title: "Gas turbine development", body: "We are building our cycle, turbomachinery and combustion design work for compact jet engines." },
  { title: "Mechanical design", body: "Our development approach includes rotating assemblies, casings and structures designed with manufacture in mind." },
  { title: "Control electronics", body: "We are developing engine control hardware and firmware alongside the engines." },
  { title: "Integration support", body: "We intend to work with platform teams on how propulsion fits their airframe." },
];

const approach = [
  { step: "01", title: "Model", body: "Design decisions start with analysis, not assumptions." },
  { step: "02", title: "Build", body: "Prototype hardware to test what the models predict." },
  { step: "03", title: "Measure", body: "Our approach includes instrumented testing as prototypes progress." },
  { step: "04", title: "Publish", body: "Specifications released only after they are measured and validated." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <HeroBackground />
        <HeroCopy />
        <div className="container-x relative pb-16 lg:absolute lg:inset-x-0 lg:bottom-16 lg:pb-0">
          <ThrustStrip className="lg:ml-auto lg:max-w-[38rem]" />
        </div>
        <p className="absolute right-[clamp(1.25rem,4vw,3rem)] bottom-4 font-mono text-[0.75rem] tracking-[0.04em] text-ice">
          {siteImages.heroBg.caption}
        </p>
      </section>

      {/* PHILOSOPHY STRIP */}
      <section aria-label="Our philosophy" className="border-b border-white/[0.06] bg-navy">
        <div className="container-x grid gap-px py-0 sm:grid-cols-3">
          {["Big vision.", "Precise engineering.", "Honest product claims."].map((t, i) => (
            <p
              key={t}
              className={
                "display py-7 text-lg font-medium sm:py-9 sm:text-xl " +
                (i > 0 ? "border-t border-white/[0.06] sm:border-t-0 sm:border-l sm:pl-8" : "")
              }
            >
              <span className="mr-3 font-mono text-xs text-blue">{"0" + (i + 1)}</span>
              {t}
            </p>
          ))}
        </div>
      </section>

      {/* ENGINES */}
      <section className="container-x py-20 md:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Engine programmes"
            title="Two mini jet engines. One clear purpose."
            lead="AS-100 and AS-20 are mini jet engine development programmes for unmanned flight. Both are in prototype development, and we say so plainly."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {engines.map((e, i) => (
            <Reveal key={e.slug} delay={i * 0.1}>
              <article className="group relative flex h-full flex-col border border-line bg-navy-2 p-6 transition-colors hover:border-blue/50 md:p-8">
                <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-blue transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="display text-4xl font-semibold md:text-5xl">
                      <Link href={"/engines/" + e.slug} className="after:absolute after:inset-0 after:content-['']">
                        {e.name}
                      </Link>
                    </h3>
                    <p className="mt-3 font-mono text-sm text-ice">{e.thrustClass} thrust class</p>
                  </div>
                  <StatusPill />
                </div>
                <div className="my-7">
                  <ProductMedia engine={e} sizes="(min-width: 1024px) 560px, 100vw" />
                </div>
                <p className="text-muted">{e.summary}</p>
                <div className="mt-8 flex items-center justify-end border-t border-white/[0.06] pt-6">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-silver">
                    View programme <Arrow />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ECU */}
      <section className="relative border-y border-white/[0.06] bg-navy">
        <div className="container-x grid gap-14 py-20 md:py-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Engine control systems"
              title="The intelligence behind the engine."
              lead="An engine is only as good as the system that controls it. We develop engine control units for our own programmes and for propulsion developers who need control electronics matched to their engines."
            />
            <figure className="mt-10">
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-line bg-midnight">
                <Image
                  src={siteImages.ecu.src}
                  alt={siteImages.ecu.alt}
                  fill
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3">
                <Caption>{siteImages.ecu.caption}</Caption>
              </figcaption>
            </figure>
            <ButtonLink href="/ecu" variant="ghost" className="mt-8">
              Engine control units
            </ButtonLink>
          </Reveal>
          <div className="lg:col-span-7">
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {ecuOfferings.map((o, i) => (
                <Reveal as="li" key={o.id} delay={i * 0.08} className="grid gap-3 py-8 sm:grid-cols-[4rem_1fr]">
                    <span className="font-mono text-sm text-blue">{o.index}</span>
                    <div>
                      <h3 className="display text-xl font-medium">{o.title}</h3>
                      <p className="mt-3 text-muted">{o.body}</p>
                    </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="container-x py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow="Engineering approach"
              title="Propulsion and control, developed together."
              lead="Our work spans the engine and the electronics that run it, so the two are designed to work together from the start."
            />
          </Reveal>
          <Reveal className="lg:col-span-6" delay={0.1}>
            <Figure image={siteImages.machining} aspect="aspect-[16/9]" sizes="(min-width: 1024px) 560px, 100vw" />
          </Reveal>
        </div>
        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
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
      <section className="border-y border-white/[0.06] bg-navy">
        <div className="container-x py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="R&D approach"
                title="We publish what we have measured. Nothing more."
                lead="You will not find invented figures on this website. Performance data is released as each programme moves through validation."
              />
            </Reveal>
            <Reveal className="lg:col-span-6" delay={0.1}>
              <Figure image={siteImages.airflow} aspect="aspect-[16/9]" sizes="(min-width: 1024px) 560px, 100vw" />
            </Reveal>
          </div>
          <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.step} delay={i * 0.08} className="relative border-t border-white/15 pt-8">
                  <span className="absolute -top-px left-0 h-px w-12 bg-blue" aria-hidden="true" />
                  <span className="font-mono text-xs text-blue">{a.step}</span>
                  <h3 className="display mt-4 text-2xl font-medium">{a.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{a.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* VISION */}
      <section className="relative isolate overflow-hidden">
        <Image
          src={siteImages.visionSky.src}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover object-right opacity-70"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(5,11,22,0.95),rgba(5,11,22,0.7)_60%,rgba(5,11,22,0.45))]" aria-hidden="true" />
        <div className="container-x relative grid gap-16 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="eyebrow">Indian aerospace vision</p>
            <h2 className="display mt-5 text-3xl leading-[1.12] font-medium md:text-5xl">
              Built in India, for the future of Indian flight.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-titanium">
              We want to contribute to India&rsquo;s indigenous aerospace capabilities: first through propulsion
              and engine control, and in the long term through complete Indian-made drones.
            </p>
            <ButtonLink href="/about" variant="ghost" className="mt-10">
              About the company
            </ButtonLink>
            <Caption className="mt-8">{siteImages.visionSky.caption}</Caption>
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
                      (s.now ? "border-blue bg-blue" : "border-white/30 bg-midnight")
                    }
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[0.68rem] tracking-[0.14em] text-ice uppercase">
                    {s.now ? "Where we are now" : "Long-term vision"}
                  </p>
                  <h3 className="display mt-2 text-2xl font-medium">{s.t}</h3>
                  <p className="mt-2 text-titanium">{s.d}</p>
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
