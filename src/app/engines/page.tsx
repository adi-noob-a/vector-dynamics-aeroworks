import Link from "next/link";
import { MediaPlate } from "@/components/media-plate";
import { PlatformMatrix } from "@/components/platform-matrix";
import { Section } from "@/components/section";
import { StatusStamp } from "@/components/status-stamp";
import { Arrow, CtaBand, PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { engines, mediaCaptions } from "@/lib/products";

export const metadata = pageMetadata({
  title: "Engines — AS-100 and AS-20 mini jet engines",
  description:
    "Explore Vector Dynamics Aeroworks mini jet engine programmes: AS-100 (1,000 N thrust class) and AS-20 (190 N thrust class), both prototypes in development.",
  path: "/engines",
});

export default function EnginesPage() {
  return (
    <>
      <PageHeader
        compact
        label="Engines"
        title="Mini jet engines for unmanned flight."
        lead="Two prototype programmes in different thrust classes."
        stamp="Prototype · In development"
      />

      <Section band="A" eyebrow="Programmes" compact>
        <div className="grid gap-5 md:grid-cols-2">
          {engines.map((e) => (
            <article
              key={e.slug}
              className="flex min-w-0 flex-col rounded-sm border border-white/10 bg-graphite-card p-4"
            >
              <MediaPlate
                src={e.media.src}
                alt={e.media.alt}
                width={e.media.width}
                height={e.media.height}
                caption={mediaCaptions[e.media.kind].note}
                ratio="aspect-[16/10]"
                maxHeight="max-h-[165px] md:max-h-[180px]"
                sizes="(min-width: 768px) 48vw, 100vw"
                priority={e.slug === "as-100"}
                fetchPriority={e.slug === "as-100" ? "high" : undefined}
                band="A"
              />

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[1.625rem] leading-none font-medium tracking-[-0.03em] text-titanium-light md:text-[1.875rem]">
                  {e.name}
                </h2>
                <StatusStamp label="Prototype" band="A" />
              </div>

              <p className="mt-1 font-mono text-[0.9375rem] font-medium text-blue-bright">
                {e.thrustClass} Class
              </p>

              <p className="mt-1 flex-1 text-[0.875rem] leading-relaxed text-titanium">
                {e.summary}
              </p>

              <div className="mt-2.5 border-t border-white/[0.08] pt-1.5">
                <Link
                  href={"/engines/" + e.slug}
                  className="group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-titanium-light transition-colors hover:text-blue-bright"
                >
                  <span>View {e.name} programme</span>
                  <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="matrix" band="B" eyebrow="Platform comparison" compact>
        <h2 className="type-h2 mb-3 text-titanium-light">
          AS-100, AS-20 and ECU at a glance.
        </h2>
        <PlatformMatrix tone="dark" compact />
      </Section>

      <CtaBand
        title="Not sure which thrust class fits your airframe?"
        body="Tell us about your platform and mission requirements. B2B technical enquiries only."
        href="/contact"
        label="Make an Enquiry"
      />
    </>
  );
}
