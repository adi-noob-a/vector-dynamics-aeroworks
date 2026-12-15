import { pageMetadata } from "@/lib/metadata";
import { LogoStacked } from "@/components/logo";
import { Reveal } from "@/components/reveal";
import Image from "next/image";
import { Caption } from "@/components/product-media";
import { getEngine, siteImages } from "@/lib/products";
import { ProductMoment } from "@/components/product-moment";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";

export const metadata = pageMetadata({
  title: "About us",
  description: "Vector Dynamics Aeroworks is a newly registered Indian aerospace company in Ranchi, Jharkhand, developing indigenous drone propulsion and engine control systems.",
  path: "/about",
});

const pillars = [
  { t: "Big vision.", d: "We are building towards complete Indian-made drones, starting with the hardest part: propulsion." },
  { t: "Precise engineering.", d: "Small engines leave no margin for sloppy work. We design, build and measure carefully." },
  { t: "Honest product claims.", d: "We state what is proven, label what is not, and never publish figures we have not measured." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="An Indian aerospace company, starting with propulsion."
        lead="Vector Dynamics Aeroworks Private Limited is a newly registered, independently funded company based in Ranchi, Jharkhand. We are developing mini jet engines and engine control units, and our engines are currently at the prototype stage."
      >
        <div className="mt-12">
          <LogoStacked />
        </div>
      </PageHero>
      <section className="container-x grid gap-12 py-24 lg:grid-cols-12">
        <Reveal className="lg:col-span-4"><p className="eyebrow">Why we exist</p></Reveal>
        <Reveal className="space-y-6 text-lg leading-relaxed text-titanium lg:col-span-8">
          <p>Propulsion is one of the most demanding parts of any aircraft, and one of the most important capabilities for a country to build for itself. We started Vector Dynamics Aeroworks to contribute to India&rsquo;s indigenous aerospace capabilities by developing and commercialising drone propulsion systems and engines.</p>
          <p>We are at the beginning. We do not have a long history to point to, and we will not pretend otherwise. What we do have is a clear direction and a commitment to doing the engineering properly.</p>
        </Reveal>
      </section>
      <section className="border-y border-white/[0.06] bg-navy/50">
        <div className="container-x grid gap-12 py-24 lg:grid-cols-12">
          <div className="lg:col-span-4"><p className="eyebrow">Indigenous propulsion</p></div>
          <div className="space-y-6 text-lg leading-relaxed text-titanium lg:col-span-8">
            <p>Our two engine programmes, AS-100 in the 1,000 N thrust class and AS-20 in the 190 N thrust class, are being developed in India for unmanned aircraft. Alongside them we develop engine control units, because an engine and its controller have to work as one.</p>
          </div>
        </div>
      </section>
      <section className="relative isolate overflow-hidden">
        <Image src={siteImages.visionSky.src} alt="" fill sizes="100vw" className="-z-10 object-cover object-right opacity-70" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(5,11,22,0.95),rgba(5,11,22,0.7)_60%,rgba(5,11,22,0.45))]" aria-hidden="true" />
        <div className="container-x grid gap-12 py-24 lg:grid-cols-12">
          <div className="lg:col-span-4"><p className="eyebrow">The long view</p></div>
          <div className="space-y-6 text-lg leading-relaxed text-titanium lg:col-span-8">
            <p>Engines come first. Over time we aim to offer integrated propulsion systems and, in the long term, complete Indian-made drones. This is our ambition, not a claim about where we are today.</p>
            <Caption>{siteImages.visionSky.caption}</Caption>
          </div>
        </div>
      </section>
      <ProductMoment engine={getEngine("as-100")} />
      <section className="bg-graphite/50">
        <div className="container-x py-24">
          <SectionHeading eyebrow="Engineering philosophy" title="Three principles we hold ourselves to." />
          <div className="mt-14 grid gap-px border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
            {pillars.map((p, i) => (
              <div key={p.t} className="bg-midnight p-8 md:p-10">
                <span className="font-mono text-xs text-electric-soft">{"0" + (i + 1)}</span>
                <h3 className="display mt-6 text-2xl font-medium">{p.t}</h3>
                <p className="mt-4 text-muted">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
