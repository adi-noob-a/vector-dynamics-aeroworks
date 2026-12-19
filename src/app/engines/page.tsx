import Link from "next/link";
import { EngagementPath } from "@/components/engagement-path";
import { MediaPlate } from "@/components/media-plate";
import { PlatformMatrix } from "@/components/platform-matrix";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { StatusStamp } from "@/components/status-stamp";
import { Arrow, ButtonLink, CtaBand, PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { engines, mediaCaptions } from "@/lib/products";

export const metadata = pageMetadata({
  title: "Mini jet engines",
  description:
    "AS-100 (1,000 N class) and AS-20 (190 N class) mini jet engine development programmes for UAVs and aerospace applications, developed in India.",
  path: "/engines",
});

const metaStrip = [
  { key: "Programmes", value: "02" },
  { key: "AS-100", value: "1,000 N class" },
  { key: "AS-20", value: "190 N class" },
  { key: "Stage", value: "Prototype" },
] as const;

export default function EnginesPage() {
  return (
    <>
      <PageHeader
        backgroundHero
        label="Engines"
        title="Mini jet engines for unmanned flight."
        lead="Two development programmes covering different thrust classes. Both are in prototype development. Specifications are published only after they are validated."
        stamp="Prototype · In development"
        metaStrip={metaStrip}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <ButtonLink href="#matrix" className="w-full sm:w-auto">
            Compare platforms
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary" className="w-full sm:w-auto">
            Make an enquiry
          </ButtonLink>
        </div>
      </PageHeader>

      {/* § 01 Programmes (Band A) */}
      <Section band="A" index="01" label="Programmes" meta="AS-100 · AS-20">
        <div className="divide-y divide-white/[0.12] border-y border-white/[0.12]">
          {engines.map((e, i) => {
            const mediaCaption = mediaCaptions[e.media.kind].note;
            const mirrored = i % 2 === 1;
            return (
              <Reveal key={e.slug}>
                <article className="group relative grid gap-10 py-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-16">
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
                    <h2 className="type-programme mt-3 text-titanium-light lg:text-[5.5rem]">
                      <Link
                        href={"/engines/" + e.slug}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {e.name}
                      </Link>
                    </h2>
                    <div className="mt-4">
                      <StatusStamp label="Prototype · In development" band="A" />
                    </div>
                    <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-titanium">{e.summary}</p>

                    <dl className="mt-6 divide-y divide-white/[0.10] border-y border-white/[0.10] text-sm">
                      <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                        <dt className="dossier-label text-ice">Thrust class</dt>
                        <dd className="font-mono font-medium text-titanium-light tabular-nums">
                          {e.thrustClass} class
                        </dd>
                      </div>
                      <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                        <dt className="dossier-label text-ice">Intended for</dt>
                        <dd className="text-titanium">{e.intendedFor}</dd>
                      </div>
                      <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                        <dt className="dossier-label text-ice">Stage</dt>
                        <dd className="text-titanium">Prototype — in development</dd>
                      </div>
                      <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                        <dt className="dossier-label text-ice">Specifications</dt>
                        <dd className="font-mono text-[0.8125rem] text-ice">
                          — Available on technical enquiry
                        </dd>
                      </div>
                    </dl>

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

      {/* § 02 Platform Matrix (Band L — Titanium light) */}
      <Section
        id="matrix"
        band="L"
        index="02"
        label="Platform comparison matrix"
        meta="Published information only"
      >
        <div className="max-w-[54ch]">
          <h2 className="type-h2 text-ink">Choosing a platform.</h2>
          <p className="type-lead mt-4 text-ink-secondary">
            Side-by-side comparison of AS-100, AS-20 and our engine control unit platforms using published facts only.
          </p>
        </div>
        <div className="mt-10">
          <PlatformMatrix tone="light" />
        </div>
      </Section>

      {/* § 03 Engagement (Band B) */}
      <Section band="B" index="03" label="How to engage" meta="B2B technical enquiry">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="dossier-label text-ice">Engagement path</p>
            <h2 className="type-h2 mt-3 text-titanium-light">Starting a discussion.</h2>
          </div>
          <div className="lg:col-span-9">
            <EngagementPath band="B" compact />
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
