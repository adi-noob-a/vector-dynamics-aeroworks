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
  appendBrand: false,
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
  "Actively developing prototypes; hardware measured as testing progresses.",
  "Specifications published only after validation.",
] as const;

const turbojetStages = [
  {
    step: "01",
    name: "Intake",
    desc: "Air enters",
    icon: (
      <svg viewBox="0 0 28 20" className="h-4 w-6 text-blue-bright" fill="none" aria-hidden="true">
        <path d="M2 3 L14 6 M2 17 L14 14 M4 10 H24 M20 7 L24 10 L20 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    step: "02",
    name: "Compressor",
    desc: "Air compressed",
    icon: (
      <svg viewBox="0 0 28 20" className="h-4 w-6 text-blue-bright" fill="none" aria-hidden="true">
        <path d="M4 3 L24 6.5 M4 17 L24 13.5 M9 5 V15 M15 6 V14 M21 7 V13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    step: "03",
    name: "Combustor",
    desc: "Fuel burns",
    icon: (
      <svg viewBox="0 0 28 20" className="h-4 w-6 text-blue-bright" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="22" height="12" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M14 6.5 C16.2 8.7 16.5 11.8 14 13.5 C11.5 11.8 11.8 8.7 14 6.5 Z" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    step: "04",
    name: "Turbine",
    desc: "Drives compressor",
    icon: (
      <svg viewBox="0 0 28 20" className="h-4 w-6 text-blue-bright" fill="none" aria-hidden="true">
        <circle cx="14" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M14 3.5 V16.5 M7.5 10 H20.5 M9.4 5.4 L18.6 14.6 M18.6 5.4 L9.4 14.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    step: "05",
    name: "Exhaust",
    desc: "Generates thrust",
    icon: (
      <svg viewBox="0 0 28 20" className="h-4 w-6 text-blue-bright" fill="none" aria-hidden="true">
        <path d="M3 5 L15 7.5 V12.5 L3 15 M17 10 H25 M22 7 L25 10 L22 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* Band 1: Compact Hero */}
      <section className="band-a relative isolate overflow-hidden">
        <HeroBackground />
        <HeroCopy />
      </section>

      {/* Band 2: Core Systems (horizontal rows on mobile, 3-col cards on desktop) */}
      <Section id="platforms" band="A" eyebrow="Core systems" compact>
        <h2 className="type-h2 text-titanium-light">
          Engines and engine control, in development.
        </h2>

        <div className="mt-4 grid gap-3 md:mt-6 md:grid-cols-3 md:gap-5">
          {corePlatforms.map((p) => (
            <Link
              key={p.name}
              href={p.href}
              className="group flex min-w-0 flex-row overflow-hidden rounded-sm border border-white/10 bg-graphite-card transition-colors duration-200 hover:border-white/25 md:flex-col"
            >
              <div className="relative min-h-[118px] w-[36%] shrink-0 overflow-hidden bg-obsidian md:aspect-[16/10] md:max-h-[190px] md:w-full">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 38vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center p-3 md:justify-start md:p-5">
                <p className="font-mono text-[0.6875rem] leading-tight tracking-[0.03em] text-ice text-pretty">
                  {p.caption}
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-2 md:mt-2">
                  <h3 className="text-[1.125rem] font-medium tracking-[-0.02em] text-titanium-light md:text-[1.375rem]">
                    {p.name}
                  </h3>
                  <span className="shrink-0 font-mono text-[0.75rem] text-blue-bright">
                    View <Arrow />
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[0.6875rem] tracking-[0.05em] text-ice uppercase md:text-[0.75rem]">
                  {p.tag}
                </p>
                <p className="mt-1 text-[0.8125rem] leading-snug text-titanium md:mt-1.5 md:text-[0.875rem]">
                  {p.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Band 3: Built in India + 5-stage turbojet explainer strip */}
      <Section band="B" eyebrow="Built in India" compact>
        <div className="rounded-sm border border-white/10 bg-graphite-card p-3.5 md:p-6">
          <div className="grid gap-3.5 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-5">
              <h2 className="type-h2 text-titanium-light">
                Propulsion and control, developed together.
              </h2>
              <p className="mt-1 font-mono text-[0.75rem] tracking-[0.12em] text-ice uppercase">
                {company.address.city}, {company.address.region}, {company.address.country}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-0 md:mt-3">
                <Link
                  href="/partners"
                  className="group inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-titanium-light transition-colors hover:text-blue-bright"
                >
                  <span>Partners &amp; roadmap</span>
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
                  className="flex items-start gap-3 py-1.5 text-[0.875rem] leading-snug text-titanium md:py-2.5 md:text-[0.9375rem]"
                >
                  <span className="mt-2 h-px w-3 shrink-0 bg-blue" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Compact 5-stage turbojet explainer strip */}
          <div className="mt-3 border-t border-white/[0.08] pt-3 md:mt-5 md:pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-ice uppercase">
                How a mini jet engine works
              </p>
              <Link
                href="/engineering"
                className="group inline-flex min-h-11 items-center gap-1.5 font-mono text-[0.75rem] text-blue-bright transition-colors hover:text-titanium-light md:min-h-8"
              >
                <span>See the engineering</span>
                <Arrow />
              </Link>
            </div>

            <ol
              aria-label="Five stages of a micro-turbojet gas path"
              className="mt-1.5 grid grid-cols-2 gap-1.5 sm:grid-cols-5 sm:gap-2"
            >
              {turbojetStages.map((s, idx) => (
                <li
                  key={s.step}
                  className={
                    "relative flex items-center gap-2 rounded-sm border border-white/[0.08] bg-obsidian/80 px-2.5 py-1.5 sm:flex-col sm:items-start sm:gap-1 sm:px-3 sm:py-2.5" +
                    (idx === 4 ? " col-span-2 sm:col-span-1" : "")
                  }
                >
                  <div className="flex items-center gap-1.5">
                    {s.icon}
                    <span className="font-mono text-[0.6875rem] text-ice">{s.step}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[0.8125rem] font-medium leading-tight text-titanium-light">
                      {s.name}
                    </p>
                    <p className="text-[0.75rem] leading-tight text-ice">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-2 flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[0.8125rem] leading-snug text-titanium">
                <span className="font-mono text-[0.75rem] text-blue-bright uppercase">ECU</span>{" "}
                — Senses speed and temperature, controls fuel delivery and ignition.
              </p>
              <p className="font-mono text-[0.6875rem] tracking-[0.04em] text-ice">
                Generic turbojet principle — illustrative.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Band 4: Slim Enquiry CTA */}
      <CtaBand
        title="Discuss your propulsion requirement."
        body="B2B technical, investor and partner enquiries."
        href="/contact"
        label="Make an Enquiry"
      />
    </>
  );
}
