import Image from "next/image";
import Link from "next/link";
import { HeroCopy } from "@/components/hero";
import { HeroBackground } from "@/components/hero-background";
import { Section } from "@/components/section";
import { Arrow, CtaBand } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { engines, mediaCaptions, siteImages } from "@/lib/products";
import { company } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Vector Dynamics Aeroworks — Indigenous Drone Propulsion",
  description:
    "Vector Dynamics Aeroworks is an Indian aerospace company developing mini jet engines (AS-100, AS-20) and engine control units for unmanned flight.",
  path: "/",
});

const corePlatforms = [
  {
    name: engines[0].name,
    tag: "1,000 N Class · Prototype",
    summary: "Mini jet engine programme for multiple aircraft and propulsion applications.",
    href: "/engines/as-100",
    src: engines[0].media.src,
    alt: engines[0].media.alt,
    caption: mediaCaptions[engines[0].media.kind].note,
  },
  {
    name: engines[1].name,
    tag: "190 N Class · Prototype",
    summary: "Compact mini jet engine programme for smaller UAVs.",
    href: "/engines/as-20",
    src: engines[1].media.src,
    alt: engines[1].media.alt,
    caption: mediaCaptions[engines[1].media.kind].note,
  },
  {
    name: "ECU",
    tag: "Engine-Specific · Configurable · Custom",
    summary: "Engine control units developed alongside our engine programmes.",
    href: "/ecu",
    src: siteImages.ecu.src,
    alt: siteImages.ecu.alt,
    caption: siteImages.ecu.caption,
  },
] as const;

const engineeringPoints = [
  "Gas turbine and control electronics treated as one system.",
  "Prototype hardware built and measured as development progresses.",
  "Specifications published only after validation.",
] as const;

export default function HomePage() {
  return (
    <>
      {/* Band 1: Compact Hero */}
      <section className="band-a relative isolate overflow-hidden">
        <HeroBackground />
        <HeroCopy />
      </section>

      {/* Band 2: Core Systems (3 dark cards) */}
      <Section id="platforms" band="A" eyebrow="Core systems" compact>
        <h2 className="type-h2 text-titanium-light">
          Engines and engine control, in development.
        </h2>

        <div className="mt-5 grid gap-3.5 md:mt-6 md:grid-cols-3 md:gap-5">
          {corePlatforms.map((p) => (
            <Link
              key={p.name}
              href={p.href}
              className="group flex min-w-0 flex-col overflow-hidden rounded-sm border border-white/10 bg-graphite-card transition-colors duration-200 hover:border-white/25"
            >
              <div className="relative aspect-[16/10] max-h-[135px] w-full overflow-hidden bg-obsidian md:max-h-[195px]">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-3.5 md:p-5">
                <p className="truncate font-mono text-[0.6875rem] tracking-[0.04em] text-ice">
                  {p.caption}
                </p>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <h3 className="text-[1.25rem] font-medium tracking-[-0.02em] text-titanium-light md:text-[1.375rem]">
                    {p.name}
                  </h3>
                  <span className="font-mono text-[0.75rem] text-blue-bright">
                    View <Arrow />
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[0.75rem] tracking-[0.05em] text-ice uppercase">
                  {p.tag}
                </p>
                <p className="mt-1.5 text-[0.875rem] leading-snug text-titanium">
                  {p.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Band 3: Built in India / Engineering strip (no Founders on Home) */}
      <Section band="B" eyebrow="Built in India" compact>
        <div className="rounded-sm border border-white/10 bg-graphite-card p-4 md:p-7">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-5">
              <h2 className="type-h2 text-titanium-light">
                Propulsion and control, developed together.
              </h2>
              <p className="mt-1.5 font-mono text-[0.75rem] tracking-[0.12em] text-ice uppercase">
                {company.address.city}, {company.address.region}, {company.address.country}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
                <Link
                  href="/engineering"
                  className="group inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-titanium-light transition-colors hover:text-blue-bright"
                >
                  <span>Our engineering</span>
                  <Arrow />
                </Link>
                <Link
                  href="/about"
                  className="group inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-titanium transition-colors hover:text-titanium-light"
                >
                  <span>About the company</span>
                  <Arrow />
                </Link>
              </div>
            </div>

            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7">
              {engineeringPoints.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-3 py-2.5 text-[0.9375rem] leading-snug text-titanium"
                >
                  <span className="mt-2.5 h-px w-3 shrink-0 bg-blue" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Band 4: Slim Enquiry CTA */}
      <CtaBand
        title="Discuss your propulsion requirement."
        body="B2B technical enquiries only."
        href="/contact"
        label="Make an Enquiry"
      />
    </>
  );
}
