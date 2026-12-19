import Link from "next/link";
import { engines, mediaCaptions, type Engine } from "@/lib/products";
import { DevelopmentStatus } from "./development-status";
import { EngagementPath } from "./engagement-path";
import { IndexRow } from "./index-row";
import { MediaPlate } from "./media-plate";
import { Reveal } from "./reveal";
import { Section } from "./section";
import { StatusStamp } from "./status-stamp";
import { ButtonLink, CtaBand } from "./ui";

export function EnginePage({ engine }: { engine: Engine }) {
  const other = engines.find((e) => e.slug !== engine.slug)!;
  const mediaCaption = mediaCaptions[engine.media.kind].note;

  const techRows = [
    { key: "Programme", value: engine.name, placeholder: false },
    { key: "Thrust class", value: engine.thrustClass + " thrust class", placeholder: false },
    { key: "Development stage", value: "Prototype — in development", placeholder: false },
    { key: "Performance & operating data", value: "To be published after validation testing", placeholder: true },
    { key: "Dimensions & mass", value: "Not yet published", placeholder: true },
    { key: "Certifications", value: "None claimed at this stage", placeholder: true },
    { key: "Further data", value: "Available on technical enquiry", placeholder: true },
  ] as const;

  return (
    <>
      {/* Header A — 5/7 dossier split, no grid, no glow */}
      <header className="band-a border-b border-white/[0.08]">
        <div className="container-x pt-14 pb-16 md:pt-20 md:pb-24">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.12] pb-4">
            <div className="flex items-center gap-4">
              <span className="dossier-label text-blue">§ 00</span>
              <nav aria-label="Breadcrumb" className="dossier-label flex items-center gap-2 text-ice">
                <Link href="/engines" className="inline-flex min-h-11 items-center px-1 hover:text-titanium-light">
                  Engines
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-titanium-light">{engine.name}</span>
              </nav>
            </div>
            <StatusStamp label="Prototype · In development" band="A" />
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <h1 className="type-programme text-titanium-light">{engine.name}</h1>
              <p className="type-figure mt-4 text-titanium-light">{engine.thrustClass}</p>
              <p className="dossier-label mt-2 text-ice">Thrust class · Mini jet engine</p>
              <p className="type-lead mt-6 max-w-[44ch] text-titanium">{engine.headline}</p>
              <div className="mt-8">
                <ButtonLink href={"/contact?product=" + engine.slug} className="w-full sm:w-auto">
                  Enquire about {engine.name}
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <MediaPlate
                src={engine.media.src}
                alt={engine.media.alt}
                width={engine.media.width}
                height={engine.media.height}
                fig="FIG. 01"
                subject={engine.name}
                caption={mediaCaption}
                ratio="aspect-[4/3]"
                sizes="(min-width: 1024px) 58vw, 100vw"
                priority
                band="A"
              />
            </div>
          </div>
        </div>
      </header>

      {/* § 01 Introduction (Band B) */}
      <Section band="B" index="01" label="Introduction" meta={engine.name + " · Overview"}>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="dossier-label text-ice">Programme overview</p>
          </div>
          <Reveal className="space-y-6 text-[1.0625rem] leading-relaxed text-titanium lg:col-span-8">
            {engine.intro.map((p) => (
              <p key={p} className="max-w-[66ch]">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* § 02 Applications (Band A) */}
      <Section band="A" index="02" label="Applications" meta="Intended use">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="dossier-label text-ice">Intended platforms</p>
            <h2 className="type-h2 mt-3 text-titanium-light">Where {engine.name} fits.</h2>
          </div>
          <div className="border-b border-white/[0.12] lg:col-span-9">
            {engine.applications.map((app, i) => (
              <IndexRow
                key={app.title}
                index={"0" + (i + 1)}
                title={app.title}
                body={app.body}
                band="A"
              />
            ))}
          </div>
        </div>
      </Section>

      {/* § 03 Technical information (Band L — Titanium light) */}
      <Section band="L" index="03" label="Technical information" meta="Published information only">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="dossier-label text-ink-secondary">Specification ledger</p>
            <h2 className="type-h2 mt-3 text-ink">What is published today.</h2>
          </div>
          <div className="lg:col-span-9">
            <dl className="divide-y divide-[rgba(10,18,34,0.14)] border-y border-[rgba(10,18,34,0.14)]">
              {techRows.map((row) => (
                <div
                  key={row.key}
                  className="grid gap-1.5 py-4 sm:grid-cols-[240px_1fr] sm:items-baseline sm:gap-6"
                >
                  <dt className="dossier-label text-ink-secondary">{row.key}</dt>
                  <dd
                    className={
                      row.placeholder
                        ? "font-mono text-[0.875rem] text-ink-secondary"
                        : "text-base font-medium text-ink"
                    }
                  >
                    {row.placeholder ? (
                      <>
                        <span aria-hidden="true" className="mr-2">—</span>
                        {row.value}
                      </>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 max-w-[66ch] text-[0.875rem] leading-relaxed text-ink-secondary">
              Thrust classes describe the class each programme is being developed for. They are not validated
              performance figures. Detailed specifications will be published only after validation.
            </p>
          </div>
        </div>
      </Section>

      {/* § 04 Development status (Band A) */}
      <Section band="A" index="04" label="Development status" meta="Prototype stage">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="dossier-label text-ice">Programme stage</p>
            <h2 className="type-h2 mt-3 text-titanium-light">Where the programme stands today.</h2>
          </div>
          <div className="lg:col-span-9">
            <DevelopmentStatus name={engine.name} />
          </div>
        </div>
      </Section>

      {/* § 05 Engagement (Band B) */}
      <Section band="B" index="05" label="How to engage" meta="B2B technical enquiry">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="dossier-label text-ice">Engagement path</p>
            <h2 className="type-h2 mt-3 text-titanium-light">Discussing {engine.name}.</h2>
          </div>
          <div className="lg:col-span-9">
            <EngagementPath
              band="B"
              compact
              ctaHref={"/contact?product=" + engine.slug}
              ctaLabel={"Enquire about " + engine.name}
            />
          </div>
        </div>
      </Section>

      {/* § 06 Related (Band A) */}
      <Section band="A" index="06" label="Related programmes" meta="Continue reading" compact>
        <div className="border-b border-white/[0.12]">
          <IndexRow
            index="01"
            title={other.name + " · " + other.thrustClass + " thrust class"}
            body={other.summary}
            href={"/engines/" + other.slug}
            meta={<span className="dossier-label text-ice">Other engine programme</span>}
            band="A"
          />
          <IndexRow
            index="02"
            title="Engine control units"
            body="Engine-specific, configurable and custom ECU development alongside our propulsion programmes."
            href="/ecu"
            meta={<span className="dossier-label text-ice">Engine control</span>}
            band="A"
          />
        </div>
      </Section>

      <CtaBand
        title={"Enquire about " + engine.name + "."}
        body={
          "Tell us about your platform and requirement. We will share what we can about the " +
          engine.name +
          " programme at its current stage."
        }
        href={"/contact?product=" + engine.slug}
        label={"Enquire about " + engine.name}
      />
    </>
  );
}
