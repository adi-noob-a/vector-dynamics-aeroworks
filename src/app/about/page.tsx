import Image from "next/image";
import Link from "next/link";
import { DossierRule } from "@/components/dossier-rule";
import { FoundersSpread } from "@/components/founders";
import { IndexRow } from "@/components/index-row";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { Arrow, ButtonLink, CtaBand, PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { siteImages } from "@/lib/products";
import { company } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About us",
  description:
    "Vector Dynamics Aeroworks is a newly registered Indian aerospace company in Ranchi, Jharkhand, developing indigenous drone propulsion and engine control systems.",
  path: "/about",
});

const companyFacts = [
  { key: "Legal name", value: company.legalName },
  { key: "Based in", value: "Ranchi, Jharkhand, India" },
  {
    key: "Focus",
    value: "Mini jet propulsion systems and engine control electronics for unmanned aerospace platforms",
  },
  {
    key: "Programmes",
    value: "AS-100 (1,000 N class) · AS-20 (190 N class) · Engine control units",
  },
  { key: "Stage", value: "Prototype development" },
  { key: "Enquiries", value: "B2B technical enquiries via contact form" },
] as const;

const pillars = [
  {
    index: "01",
    t: "Big vision.",
    d: "We are building towards complete Indian-made drones, starting with the hardest part: propulsion.",
  },
  {
    index: "02",
    t: "Precise engineering.",
    d: "Small engines leave no margin for sloppy work. We design, build and measure carefully.",
  },
  {
    index: "03",
    t: "Honest product claims.",
    d: "We state what is proven, label what is not, and never publish figures we have not measured.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About us"
        title="An Indian aerospace company, starting with propulsion."
        lead="Vector Dynamics Aeroworks Private Limited is a newly registered, independently funded company based in Ranchi, Jharkhand. We are developing mini jet engines and engine control units, and our engines are currently at the prototype stage."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <ButtonLink href="#founders" className="w-full sm:w-auto">
            Meet the founders
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary" className="w-full sm:w-auto">
            Make an enquiry
          </ButtonLink>
        </div>
      </PageHeader>

      {/* § 01 Company facts (Band B) */}
      <Section band="B" index="01" label="Company facts" meta="Published company overview">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="dossier-label text-ice">Company</p>
            <h2 className="type-h2 mt-3 text-titanium-light">At a glance.</h2>
          </div>
          <dl className="divide-y divide-white/[0.12] border-y border-white/[0.12] lg:col-span-8">
            {companyFacts.map((row) => (
              <div key={row.key} className="grid gap-1.5 py-4 sm:grid-cols-[170px_1fr] sm:items-baseline sm:gap-6">
                <dt className="dossier-label text-ice">{row.key}</dt>
                <dd className="text-base text-titanium-light">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* § 02 Why we exist (Band A) */}
      <Section band="A" index="02" label="Why we exist" meta="Origin & purpose">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="dossier-label text-ice">Purpose</p>
            <h2 className="type-h2 mt-3 text-titanium-light">Starting with the hardest subsystem.</h2>
          </div>
          <Reveal className="space-y-6 text-[1.0625rem] leading-relaxed text-titanium lg:col-span-8">
            <p className="max-w-[66ch]">
              Propulsion is one of the most demanding parts of any aircraft, and one of the most important capabilities
              for a country to build for itself. We started Vector Dynamics Aeroworks to contribute to India&rsquo;s
              indigenous aerospace capabilities by developing and commercialising drone propulsion systems and engines.
            </p>
            <p className="max-w-[66ch]">
              We are at the beginning. We do not have a long history to point to, and we will not pretend otherwise.
              What we do have is a clear direction and a commitment to doing the engineering properly.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* § 03 Founders (Band L — Titanium light) */}
      <Section
        id="founders"
        band="L"
        index="03"
        label="Founders"
        meta="Ranchi, Jharkhand, India"
      >
        <FoundersSpread />
      </Section>

      {/* § 04 Indigenous propulsion (Band A) */}
      <Section band="A" index="04" label="Indigenous propulsion" meta="Current programmes">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="dossier-label text-ice">What we are developing</p>
            <h2 className="type-h2 mt-3 text-titanium-light">Engines and control, developed in India.</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="max-w-[66ch] text-[1.0625rem] leading-relaxed text-titanium">
              Our two engine programmes, AS-100 in the 1,000 N thrust class and AS-20 in the 190 N thrust class, are
              being developed in India for unmanned aircraft. Alongside them we develop engine control units, because an
              engine and its controller have to work as one.
            </p>
            <div className="mt-10 border-b border-white/[0.12]">
              <IndexRow
                index="01"
                title="AS-100 · 1,000 N thrust class"
                body="Mini jet engine development programme for multiple aircraft and propulsion applications."
                href="/engines/as-100"
                meta={<span className="dossier-label text-ice">Prototype</span>}
                band="A"
              />
              <IndexRow
                index="02"
                title="AS-20 · 190 N thrust class"
                body="Compact mini jet engine development programme for smaller unmanned aerial vehicles."
                href="/engines/as-20"
                meta={<span className="dossier-label text-ice">Prototype</span>}
                band="A"
              />
              <IndexRow
                index="03"
                title="Engine control units"
                body="Engine-specific, configurable and custom ECU development."
                href="/ecu"
                meta={<span className="dossier-label text-ice">In development</span>}
                band="A"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* § 05 Principles (Band B) */}
      <Section band="B" index="05" label="Engineering philosophy" meta="Three principles">
        <div className="max-w-[54ch]">
          <h2 className="type-h2 text-titanium-light">Three principles we hold ourselves to.</h2>
        </div>
        <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          {pillars.map((p) => (
            <li key={p.index} className="relative border-t border-white/[0.16] pt-6">
              <span className="absolute -top-px left-0 h-px w-12 bg-blue-bright" aria-hidden="true" />
              <span className="mono-index text-blue-bright">{p.index}</span>
              <h3 className="type-h3 mt-4 text-titanium-light">{p.t}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-titanium">{p.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* § 06 The long view (Band A with vision sky) */}
      <section className="band-a relative isolate overflow-hidden">
        <Image
          src={siteImages.visionSky.src}
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover object-right opacity-55"
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(5,11,22,0.96)_0%,rgba(5,11,22,0.80)_58%,rgba(5,11,22,0.50)_100%)]"
          aria-hidden="true"
        />
        <DossierRule index="06" label="The long view" meta="Long-term ambition" band="A" />
        <div className="container-x section-pad">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="dossier-label text-ice">Direction</p>
              <h2 className="type-h2 mt-3 text-titanium-light">From engines to complete systems.</h2>
            </div>
            <div className="space-y-6 lg:col-span-8">
              <p className="type-lead max-w-[58ch] text-titanium">
                Engines come first. Over time we aim to offer integrated propulsion systems and, in the long term,
                complete Indian-made drones. This is our ambition, not a claim about where we are today.
              </p>
              <div className="border-t border-white/[0.14] pt-5">
                <Link
                  href="/engines/as-100"
                  className="group inline-flex min-h-11 items-center gap-3 font-mono text-[0.875rem] text-titanium-light underline decoration-white/30 underline-offset-4 transition-colors hover:text-blue-bright"
                >
                  <span>AS-100 · 1,000 N class · Prototype</span>
                  <Arrow />
                </Link>
              </div>
              <p className="font-mono text-[0.75rem] text-ice">{siteImages.visionSky.caption}</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
