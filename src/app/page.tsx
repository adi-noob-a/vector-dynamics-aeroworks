import Image from "next/image";
import Link from "next/link";
import { DossierRule } from "@/components/dossier-rule";
import { EngagementPath } from "@/components/engagement-path";
import { FoundersPreview } from "@/components/founders";
import { HeroCopy } from "@/components/hero";
import { HeroBackground } from "@/components/hero-background";
import { IndexRow } from "@/components/index-row";
import { MediaPlate } from "@/components/media-plate";
import { PlatformMatrix } from "@/components/platform-matrix";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { StatusStamp } from "@/components/status-stamp";
import { Arrow, CtaBand } from "@/components/ui";
import { ecuOfferings, engines, mediaCaptions, siteImages } from "@/lib/products";

const approach = [
  { step: "01", title: "Model", body: "Design decisions start with analysis, not assumptions." },
  { step: "02", title: "Build", body: "Prototype hardware to test what the models predict." },
  { step: "03", title: "Measure", body: "Our approach includes instrumented testing as prototypes progress." },
  { step: "04", title: "Publish", body: "Specifications released only after they are measured and validated." },
] as const;

const visionProgression = [
  {
    index: "01",
    title: "Engines",
    stage: "Where we are now",
    body: "Mini jet engine development programmes (AS-100 and AS-20) and matched engine control units at the prototype stage.",
    current: true,
  },
  {
    index: "02",
    title: "Propulsion systems",
    stage: "Long-term vision",
    body: "Integrated propulsion systems pairing indigenous gas turbine hardware, control electronics and airframe integration.",
    current: false,
  },
  {
    index: "03",
    title: "Complete Indian-made drones",
    stage: "Long-term ambition",
    body: "Moving from propulsion towards complete indigenous unmanned aircraft, built from the hardest subsystem outward.",
    current: false,
  },
] as const;

export default function Home() {
  return (
    <>
      {/* HERO (Band A) */}
      <section className="band-a relative isolate overflow-hidden">
        <HeroBackground />
        <HeroCopy />
      </section>

      {/* § 01 Platforms at a glance (Band L — Titanium light) */}
      <Section
        id="platforms"
        band="L"
        index="01"
        label="Platforms at a glance"
        meta="Published information only"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <p className="dossier-label text-ink-secondary">AS-100 · AS-20 · ECU</p>
            <h2 className="type-h2 mt-3 text-ink">Three platforms. One engineering effort.</h2>
          </div>
          <div className="lg:col-span-9">
            <PlatformMatrix tone="light" showDetailLink />
          </div>
        </div>
      </Section>

      {/* § 02 Engine programmes (Band A) */}
      <Section
        band="A"
        index="02"
        label="Engine programmes"
        meta="VDA · Propulsion"
      >
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-h2 text-titanium-light">Two mini jet engines. One clear purpose.</h2>
          </div>
          <div className="lg:col-span-8 lg:flex lg:items-end">
            <p className="type-lead max-w-[58ch] text-titanium">
              AS-100 and AS-20 are mini jet engine development programmes for unmanned flight. Both are in prototype
              development, and we say so plainly.
            </p>
          </div>
        </div>

        <div className="mt-14 divide-y divide-white/[0.12] border-y border-white/[0.12]">
          {engines.map((e, i) => {
            const mediaCaption = mediaCaptions[e.media.kind].note;
            const mirrored = i % 2 === 1;
            return (
              <Reveal key={e.slug}>
                <article className="group relative grid gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-16">
                  <div className={mirrored ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"}>
                    <MediaPlate
                      src={e.media.src}
                      alt={e.media.alt}
                      width={e.media.width}
                      height={e.media.height}
                      fig={e.fig}
                      subject={e.name}
                      caption={mediaCaption}
                      ratio="aspect-[4/3]"
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      band="A"
                      imgClassName="group-hover:scale-[1.015]"
                    />
                  </div>

                  <div className={mirrored ? "lg:order-1 lg:col-span-5" : "lg:col-span-5"}>
                    <span className="mono-index text-blue">{e.code}</span>
                    <h3 className="type-programme mt-3 text-titanium-light lg:text-[5.5rem]">
                      <Link
                        href={"/engines/" + e.slug}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {e.name}
                      </Link>
                    </h3>
                    <div className="mt-4 flex flex-wrap items-baseline gap-3">
                      <span className="font-mono text-[1.875rem] font-medium tracking-[-0.03em] text-titanium-light tabular-nums lg:text-[2.25rem]">
                        {e.thrustClass}
                      </span>
                      <span className="dossier-label text-ice">Thrust class</span>
                    </div>
                    <div className="mt-5">
                      <StatusStamp label="Prototype · In development" band="A" />
                    </div>
                    <p className="mt-6 max-w-[44ch] text-base leading-relaxed text-titanium">{e.summary}</p>
                    <span className="mt-7 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-titanium-light underline decoration-white/30 underline-offset-4 transition-colors group-hover:text-blue-bright group-hover:decoration-blue-bright">
                      <span>View {e.name} programme</span>
                      <Arrow />
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* § 03 Engine control (Band B) */}
      <Section
        band="B"
        index="03"
        label="Engine control units"
        meta="Matched control electronics"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="type-h2 text-titanium-light">Engine control, matched to the engine.</h2>
            <p className="type-lead mt-5 max-w-[46ch] text-titanium">
              We are developing engine control units for our own engine programmes and for propulsion developers —
              engine-specific, configurable or custom.
            </p>
            <div className="mt-8">
              <MediaPlate
                src={siteImages.ecu.src}
                alt={siteImages.ecu.alt}
                width={siteImages.ecu.width}
                height={siteImages.ecu.height}
                fig="FIG. 04"
                subject="ECU"
                caption={siteImages.ecu.caption}
                ratio="aspect-[4/3]"
                sizes="(min-width: 1024px) 42vw, 100vw"
                band="B"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-b border-white/[0.12]">
              {ecuOfferings.map((o) => (
                <IndexRow
                  key={o.id}
                  index={o.index}
                  title={o.title}
                  body={o.body}
                  href={"/ecu#" + o.id}
                  meta={<span className="dossier-label text-ice">In development</span>}
                  band="B"
                />
              ))}
            </div>
            <div className="mt-8">
              <Link
                href="/ecu"
                className="group inline-flex min-h-11 items-center gap-2 text-base font-medium text-titanium-light underline decoration-white/30 underline-offset-4 transition-colors hover:text-blue-bright hover:decoration-blue-bright"
              >
                <span>Explore engine control units</span>
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* § 04 Engagement (Band A) */}
      <Section
        id="engagement"
        band="A"
        index="04"
        label="How to engage"
        meta="B2B Technical Discussion"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-h2 text-titanium-light">
              From technical requirement to prototype discussion.
            </h2>
            <p className="type-lead mt-5 max-w-[44ch] text-titanium">
              Enquiries are handled directly by our team. There is no online ordering; every engagement starts with a
              technical conversation.
            </p>
          </div>
          <div className="lg:col-span-8">
            <EngagementPath band="A" />
          </div>
        </div>
      </Section>

      {/* § 05 Engineering approach (Band B) */}
      <Section
        band="B"
        index="05"
        label="Engineering"
        meta="Propulsion & control as one system"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <h2 className="type-h2 text-titanium-light">
              Propulsion and control, developed together.
            </h2>
            <p className="type-lead mt-5 max-w-[50ch] text-titanium">
              Compact jet engines leave little room for error. Our development approach treats the gas turbine and the
              control electronics that run it as one system.
            </p>
            <p className="dossier-label mt-6 border-t border-white/[0.12] pt-5 text-blue-bright">
              Big vision · Precise engineering · Honest product claims
            </p>
            <div className="mt-6">
              <Link
                href="/engineering"
                className="group inline-flex min-h-11 items-center gap-2 text-base font-medium text-titanium-light underline decoration-white/30 underline-offset-4 transition-colors hover:text-blue-bright hover:decoration-blue-bright"
              >
                <span>Our engineering</span>
                <Arrow />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaPlate
              src={siteImages.machining.src}
              alt={siteImages.machining.alt}
              width={siteImages.machining.width}
              height={siteImages.machining.height}
              fig="FIG. 05"
              caption={siteImages.machining.caption}
              ratio="aspect-[3/2]"
              sizes="(min-width: 1024px) 50vw, 100vw"
              band="B"
            />
          </div>
        </div>

        <ol className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {approach.map((item) => (
            <li key={item.step} className="relative border-t border-white/[0.16] pt-6">
              <span className="absolute -top-px left-0 h-px w-12 bg-blue-bright" aria-hidden="true" />
              <span className="mono-index text-blue-bright">{item.step}</span>
              <h3 className="type-h3 mt-4 text-titanium-light">{item.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-titanium">{item.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* § 06 Founders (Band L — Titanium light) */}
      <Section
        id="founders"
        band="L"
        index="06"
        label="Founders"
        meta="Vector Dynamics Aeroworks Private Limited"
      >
        <FoundersPreview />
      </Section>

      {/* § 07 Vision (Band A with vision sky image + scrim) */}
      <section className="band-a relative isolate overflow-hidden">
        <Image
          src={siteImages.visionSky.src}
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover object-right opacity-55"
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(5,11,22,0.96)_0%,rgba(5,11,22,0.82)_55%,rgba(5,11,22,0.58)_100%)]"
          aria-hidden="true"
        />
        <DossierRule
          index="07"
          label="Indian aerospace vision"
          meta="Long-term direction"
          band="A"
        />
        <div className="container-x section-pad">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <h2 className="type-h2 text-titanium-light">
                Built in India, for the future of Indian flight.
              </h2>
              <p className="type-lead mt-6 max-w-[50ch] text-titanium">
                Engines come first. Over time we aim to offer integrated propulsion systems and, in the long term,
                complete Indian-made drones. This is our ambition, not a claim about where we are today.
              </p>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="group inline-flex min-h-11 items-center gap-2 text-base font-medium text-titanium-light underline decoration-white/30 underline-offset-4 transition-colors hover:text-blue-bright hover:decoration-blue-bright"
                >
                  <span>About the company</span>
                  <Arrow />
                </Link>
              </div>
              <p className="mt-8 font-mono text-[0.75rem] text-ice">{siteImages.visionSky.caption}</p>
            </div>

            <ol className="divide-y divide-white/[0.12] border-y border-white/[0.12] lg:col-span-6">
              {visionProgression.map((item) => (
                <li key={item.index} className="py-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className={"mono-index " + (item.current ? "text-blue" : "text-ice")}>
                      {item.index}
                    </span>
                    <span
                      className={
                        "dossier-label " + (item.current ? "text-blue-bright" : "text-ice")
                      }
                    >
                      {item.stage}
                    </span>
                  </div>
                  <h3 className="type-h3 mt-3 text-titanium-light">{item.title}</h3>
                  <p className="mt-2 max-w-[54ch] text-[0.9375rem] leading-relaxed text-titanium">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Closing CTA (Band B) */}
      <CtaBand />
    </>
  );
}
