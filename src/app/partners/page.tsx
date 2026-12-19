import Link from "next/link";
import { Section } from "@/components/section";
import { Arrow, CtaBand, PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Partners & Investors",
  description:
    "Indigenous mini jet propulsion thesis, engineering roadmap, and collaboration tracks for investors, academic institutions, government bodies and manufacturing partners.",
  path: "/partners",
});

const whyNowFacts = [
  {
    stat: "₹1.78 lakh crore",
    label: "Record domestic defence production (FY 2025–26)",
    shortBody: "Up 15.6% YoY; private share 24% (~₹42,000 cr); exports ₹38,424 cr.",
    body: "Annual defence output grew 15.6% YoY to ₹1.78 lakh crore, with the private sector at 24% (~₹42,000 crore) and exports reaching ₹38,424 crore.",
    sources: [
      {
        label: "PIB, Jun 2026",
        href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2273824",
      },
    ],
  },
  {
    stat: "6% vs 69%",
    label: "Widest indigenisation gap lies in propulsion",
    shortBody: "Only 6% of propulsion items across 5,417 PIL entries vs 69% mechanical.",
    body: "Across 5,417 entries in six Positive Indigenisation Lists, only 6% of propulsion, engine and transmission items were labelled already indigenised — versus 69% for mechanical hardware.",
    sources: [
      {
        label: "India Today, Aug 2026",
        href: "https://www.indiatoday.in/india/story/india-defence-indigenisation-tejas-vikrant-imported-engines-2975934-2026-08-21",
      },
    ],
  },
  {
    stat: "350 kg class",
    label: "National focus on expendable turbojets",
    shortBody: "DRDO GTRE & Azad realised India's first indigenous 350 kg-class turbojet.",
    body: "In July 2026, DRDO's GTRE and Azad Engineering realised India's first indigenous 350 kg-class expendable turbojet, highlighting national priority on domestic small gas-turbine ecosystems.",
    sources: [
      {
        label: "Organiser, Jul 2026",
        href: "https://organiser.org/2026/07/24/371428/bharat/drdo-develops-indias-first-indigenous-350-kg-thrust-class-expendable-turbojet-engine/",
      },
    ],
  },
  {
    stat: "₹1,981.90 cr · 676 startups",
    label: "Indigenous UAV demand and startup pathways",
    shortBody: "MoD ₹1,981.90 cr UAV procurement; iDEX 676 startups, 548 contracts, ₹2,326 cr.",
    body: "MoD emergency procurement (₹1,981.90 crore, Jun 2025) covered indigenous drones and loitering munitions; iDEX has onboarded 676 startups/MSMEs with 548 R&D contracts and ₹2,326 crore in procurement.",
    sources: [
      {
        label: "PIB, Jun 2025",
        href: "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2139102",
      },
      {
        label: "Financial Express, Aug 2026",
        href: "https://www.financialexpress.com/business/defence/676-startups-548-contracts-how-idex-is-scaling-indias-defence-tech-ambitions-4314686/",
      },
    ],
  },
] as const;

const programmes = [
  {
    name: "AS-100",
    badge: "1,000 N thrust class",
    summary:
      "Mini jet engine programme for multiple aircraft and unmanned propulsion applications.",
    href: "/engines/as-100",
  },
  {
    name: "AS-20",
    badge: "190 N thrust class",
    summary:
      "Compact mini jet engine programme for smaller unmanned aerial vehicles.",
    href: "/engines/as-20",
  },
  {
    name: "ECU Platforms",
    badge: "Engine-specific · Configurable · Custom",
    summary:
      "Matched engine control electronics developed alongside our engines and for propulsion developers.",
    href: "/ecu",
  },
] as const;

const roadmapSteps = [
  {
    step: "01",
    title: "Design & CAD",
    status: "In progress",
    active: true,
    body: "Core turbojet geometry, rotor architecture and mechanical packaging.",
  },
  {
    step: "02",
    title: "CFD & FEA Simulation",
    status: "Next",
    active: false,
    body: "Aerothermal and structural validation using SU2, OpenFOAM and ANSYS.",
  },
  {
    step: "03",
    title: "Prototype Manufacturing",
    status: "Planned",
    active: false,
    body: "Precision CNC machining and investment casting with supply-chain partners.",
  },
  {
    step: "04",
    title: "Static Bench Testing",
    status: "Planned",
    active: false,
    body: "Instrumented ground runs and validated performance measurement.",
  },
  {
    step: "05",
    title: "ECU Integration & Evaluation",
    status: "Planned",
    active: false,
    body: "Closed-loop controller integration and technical evaluation with integrators.",
  },
] as const;

const tracks = [
  {
    title: "Investors",
    eyebrow: "Capital & backing",
    shortBody: "Deep-tech investors backing indigenous propulsion.",
    body: "Deep-tech and aerospace investors backing indigenous Indian propulsion from early engineering through validated hardware.",
    cta: "Investor enquiry",
    href: "/contact?type=investor",
  },
  {
    title: "Academic & Research Institutions",
    eyebrow: "Simulation & labs",
    shortBody: "Universities & labs for CFD/FEA, ANSYS and test research.",
    body: "Universities and propulsion labs collaborating on CFD/FEA validation, simulation software access (including ANSYS) and test research.",
    cta: "Academic collaboration",
    href: "/contact?type=academic",
  },
  {
    title: "Government & Defence Bodies",
    eyebrow: "Indigenous programmes",
    shortBody: "Defence & R&D agencies evaluating indigenous propulsion.",
    body: "Agencies and defence stakeholders evaluating indigenous unmanned propulsion development and R&D grant pathways.",
    cta: "Government / defence enquiry",
    href: "/contact?type=government",
  },
  {
    title: "Manufacturing Partners",
    eyebrow: "CNC & casting",
    shortBody: "5-axis CNC shops & casting foundries for prototypes.",
    body: "Precision 5-axis CNC machining shops and investment casting foundries capable of prototype turbomachinery components.",
    cta: "Manufacturing partnership",
    href: "/contact?type=manufacturing",
  },
] as const;

export default function PartnersPage() {
  return (
    <>
      {/* 1. Header */}
      <PageHeader
        compact
        label="Partners & investors"
        stamp="Actively in development"
        title="Building indigenous mini jet propulsion in India."
        lead="Vector Dynamics Aeroworks is actively developing the AS-100 (1,000 N class), AS-20 (190 N class) and matched engine control units in Ranchi, Jharkhand."
      />

      {/* 2. Why now */}
      <Section band="A" eyebrow="Why now" compact className="[&>div]:py-4 md:[&>div]:py-8">
        <div className="max-w-[52rem]">
          <h2 className="type-h2 text-titanium-light">
            Why indigenous small jet propulsion matters now.
          </h2>
          <p className="mt-1.5 text-[0.9375rem] leading-snug text-titanium">
            India&rsquo;s unmanned aerospace demand is accelerating, while small gas-turbine propulsion remains one of the hardest domestic bottlenecks.
          </p>
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:gap-3 md:mt-4 md:gap-4">
          {whyNowFacts.map((item) => (
            <article
              key={item.label}
              className="flex min-w-0 flex-col justify-between rounded-sm border border-white/10 bg-graphite-card p-2.5 sm:p-3.5 md:p-4"
            >
              <div>
                <p className="font-mono text-[0.8125rem] font-medium leading-tight tracking-[-0.02em] text-blue-bright sm:text-[1.0625rem] md:text-[1.1875rem]">
                  {item.stat}
                </p>
                <h3 className="mt-0.5 text-[0.78rem] font-medium leading-tight text-titanium-light sm:text-[0.9375rem] md:text-[1rem]">
                  {item.label}
                </h3>
                <p className="mt-1 text-[0.72rem] leading-[1.35] text-titanium sm:hidden">
                  {item.shortBody}
                </p>
                <p className="mt-1 hidden text-[0.8125rem] leading-snug text-titanium sm:block md:text-[0.875rem]">
                  {item.body}
                </p>
              </div>
              <div className="mt-1.5 -mb-2 flex flex-wrap items-center gap-x-2 gap-y-0 border-t border-white/[0.08] pt-0.5 font-mono text-[0.6875rem] text-ice sm:gap-x-3 sm:text-[0.75rem] md:mt-2">
                <span>Source:</span>
                {item.sources.map((src) => (
                  <a
                    key={src.href}
                    href={src.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-titanium underline decoration-white/25 underline-offset-4 transition-colors hover:text-blue-bright hover:decoration-blue-bright"
                  >
                    {src.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-2.5 font-mono text-[0.75rem] leading-snug text-ice">
          Public industry context cited from published sources. Vector Dynamics Aeroworks is an independent private company and claims no affiliation with DRDO, iDEX or government programmes.
        </p>
      </Section>

      {/* 3. What we are developing */}
      <Section band="B" eyebrow="Programmes" compact className="[&>div]:py-4 md:[&>div]:py-8">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="type-h2 text-titanium-light">
            Three platforms under active development.
          </h2>
          <Link
            href="/engines"
            className="group inline-flex min-h-11 items-center gap-1.5 font-mono text-[0.8125rem] text-blue-bright transition-colors hover:text-titanium-light"
          >
            <span>Explore engines</span>
            <Arrow />
          </Link>
        </div>

        <div className="mt-2 grid gap-1.5 md:mt-4 md:grid-cols-3 md:gap-4">
          {programmes.map((p) => (
            <Link
              key={p.name}
              href={p.href}
              className="group flex flex-col justify-between rounded-sm border border-white/10 bg-graphite-card p-2.5 transition-colors hover:border-white/25 md:p-5"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[1.125rem] font-medium tracking-[-0.02em] text-titanium-light md:text-[1.1875rem]">
                    {p.name}
                  </h3>
                  <span className="font-mono text-[0.75rem] text-blue-bright">
                    View <Arrow />
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[0.75rem] tracking-[0.05em] text-ice uppercase">
                  {p.badge}
                </p>
                <p className="mt-1 text-[0.78rem] leading-snug text-titanium md:mt-1.5 md:text-[0.875rem]">
                  {p.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-2.5 font-mono text-[0.75rem] text-ice">
          Thrust classes describe the class each programme is being developed for and are not validated performance figures.
        </p>
      </Section>

      {/* 4. Development roadmap */}
      <Section band="A" eyebrow="Development roadmap" compact className="[&>div]:py-4 md:[&>div]:py-8">
        <h2 className="type-h2 text-titanium-light">
          Engineering progression from design to evaluation.
        </h2>

        <ol className="mt-3 divide-y divide-white/[0.08] rounded-sm border border-white/10 bg-graphite-card md:mt-5 md:grid md:grid-cols-5 md:gap-3 md:divide-y-0 md:border-0 md:bg-transparent">
          {roadmapSteps.map((s) => (
            <li
              key={s.step}
              className={
                "flex flex-col px-3 py-1.5 md:rounded-sm md:border md:p-4 " +
                (s.active
                  ? "md:border-blue/40 md:bg-graphite-card"
                  : "md:border-white/10 md:bg-graphite-card/70")
              }
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 md:contents">
                  <span className="font-mono text-[0.75rem] text-ice">{s.step}</span>
                  <h3 className="text-[0.9375rem] font-medium leading-snug text-titanium-light md:hidden">
                    {s.title}
                  </h3>
                </div>
                <span
                  className={
                    "rounded-[2px] border px-2 py-0.5 font-mono text-[0.6875rem] uppercase tracking-[0.06em] " +
                    (s.active
                      ? "border-blue/50 bg-blue/15 text-blue-bright"
                      : "border-white/15 text-ice")
                  }
                >
                  {s.status}
                </span>
              </div>
              <h3 className="mt-2.5 hidden text-[0.9375rem] font-medium leading-snug text-titanium-light md:block">
                {s.title}
              </h3>
              <p className="mt-0.5 text-[0.75rem] leading-snug text-titanium md:mt-1 md:text-[0.8125rem]">
                {s.body}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-2.5 font-mono text-[0.75rem] text-ice">
          Stages reflect our intended engineering sequence, not commitments to dates.
        </p>
      </Section>

      {/* 5. Collaboration tracks */}
      <Section band="B" eyebrow="Collaborate with us" compact className="[&>div]:py-4 md:[&>div]:py-8">
        <h2 className="type-h2 text-titanium-light">
          Who we are looking to work with.
        </h2>

        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:gap-3 md:mt-4 md:gap-4">
          {tracks.map((t) => (
            <div
              key={t.title}
              className="flex min-w-0 flex-col justify-between rounded-sm border border-white/10 bg-graphite-card p-2.5 sm:p-3.5 md:p-4"
            >
              <div>
                <p className="eyebrow text-ice">{t.eyebrow}</p>
                <h3 className="mt-0.5 text-[0.875rem] font-medium leading-tight tracking-[-0.015em] text-titanium-light sm:text-[1rem] md:text-[1.0625rem]">
                  {t.title}
                </h3>
                <p className="mt-1 text-[0.72rem] leading-[1.35] text-titanium sm:hidden">
                  {t.shortBody}
                </p>
                <p className="mt-1 hidden text-[0.8125rem] leading-snug text-titanium sm:block md:text-[0.875rem]">
                  {t.body}
                </p>
              </div>
              <div className="mt-1.5 border-t border-white/[0.08] pt-1 md:mt-2.5 md:pt-1.5">
                <Link
                  href={t.href}
                  className="group inline-flex min-h-11 items-center gap-1 font-mono text-[0.72rem] leading-tight text-blue-bright transition-colors hover:text-titanium-light sm:gap-1.5 sm:text-[0.8125rem]"
                >
                  <span>{t.cta}</span>
                  <Arrow />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 6. Enquiry CTA band */}
      <CtaBand
        title="Talk to us about partnering."
        body="Investors, academic institutions, government bodies and manufacturing partners."
        href="/contact"
        label="Make an Enquiry"
      />
    </>
  );
}
