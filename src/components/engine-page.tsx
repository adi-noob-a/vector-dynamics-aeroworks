import Link from "next/link";
import { mediaCaptions, type Engine } from "@/lib/products";
import { MediaPlate } from "./media-plate";
import { Section } from "./section";
import { StatusStamp } from "./status-stamp";
import { ButtonLink, CtaBand } from "./ui";

export function EnginePage({ engine }: { engine: Engine }) {
  const mediaCaption = mediaCaptions[engine.media.kind].note;

  const techRows = [
    { key: "Programme", value: engine.name, placeholder: false },
    { key: "Thrust class", value: engine.thrustClass + " thrust class", placeholder: false },
    { key: "Development stage", value: "Prototype — in development", placeholder: false },
    { key: "Intended for", value: engine.intendedFor, placeholder: false },
    { key: "Performance & operating data", value: "To be published after validation testing", placeholder: true },
    { key: "Dimensions & mass", value: "Not yet published", placeholder: true },
    { key: "Further data", value: "Available on technical enquiry", placeholder: true },
  ] as const;

  return (
    <>
      {/* 2-col split header */}
      <header className="band-a">
        <div className="container-x pt-7 pb-8 md:pt-10 md:pb-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="eyebrow md:text-xs flex items-center gap-2 text-ice">
              <Link href="/engines" className="inline-flex min-h-11 items-center px-1 hover:text-titanium-light">
                Engines
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-titanium-light">{engine.name}</span>
            </nav>
            <StatusStamp label="Prototype · In development" band="A" />
          </div>

          <div className="mt-5 grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-6">
              <h1 className="type-programme text-titanium-light">{engine.name}</h1>
              <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="type-figure text-titanium-light">{engine.thrustClass}</p>
                <span className="eyebrow text-ice">Thrust class · Mini jet engine</span>
              </div>
              <p className="type-lead mt-4 max-w-[46ch] text-titanium">{engine.headline}</p>
              <div className="mt-6">
                <ButtonLink href={"/contact?product=" + engine.slug} className="w-full sm:w-auto">
                  Enquire about {engine.name}
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaPlate
                src={engine.media.src}
                alt={engine.media.alt}
                width={engine.media.width}
                height={engine.media.height}
                caption={mediaCaption}
                ratio="aspect-[16/10]"
                maxHeight="max-h-[220px] md:max-h-[360px]"
                sizes="(min-width: 1024px) 48vw, 100vw"
                priority
                band="A"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Key facts — compact dark card */}
      <Section band="B" eyebrow="Key facts" compact>
        <div className="rounded-sm border border-white/10 bg-graphite-card p-5 md:p-7">
          <div className="grid gap-7 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <h2 className="type-h2 text-titanium-light">What is published today.</h2>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-titanium">
                Detailed data is shared on technical enquiry and published only after validation testing.
              </p>
              <p className="mt-4 border-t border-white/[0.08] pt-3 font-mono text-[0.75rem] leading-relaxed text-ice">
                <span className="text-titanium-light">Prototype development</span> → Validation testing → Specification release
              </p>
            </div>

            <div className="lg:col-span-7">
              <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {techRows.map((r) => (
                  <div key={r.key} className="grid gap-1 py-2.5 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                    <dt className="font-mono text-[0.75rem] font-medium tracking-[0.08em] text-ice uppercase sm:col-span-5">
                      {r.key}
                    </dt>
                    <dd
                      className={
                        "text-[0.9375rem] sm:col-span-7 " +
                        (r.placeholder ? "italic text-ice" : "font-medium text-titanium-light")
                      }
                    >
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[0.8125rem] text-ice">
                Thrust classes describe the class each programme is being developed for and are not validated performance figures.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand
        title={"Enquire about " + engine.name + "."}
        body="Tell us about your airframe, thrust requirement and schedule. B2B technical enquiries only."
        href={"/contact?product=" + engine.slug}
        label={"Enquire about " + engine.name}
      />
    </>
  );
}
