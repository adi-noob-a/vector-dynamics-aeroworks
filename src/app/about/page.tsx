import { FoundersSpread } from "@/components/founders";
import { Section } from "@/components/section";
import { ButtonLink, CtaBand, PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About us",
  description:
    "Vector Dynamics Aeroworks is a newly registered Indian aerospace company in Ranchi, Jharkhand, developing indigenous drone propulsion and engine control systems.",
  path: "/about",
});

const companyFacts = [
  { key: "Based in", value: "Ranchi, Jharkhand, India" },
  { key: "Programmes", value: "AS-100 · AS-20 · ECU" },
  { key: "Stage", value: "Prototype development" },
] as const;

const pillars = [
  {
    t: "Big vision.",
    d: "We are building towards complete Indian-made drones, starting with the hardest part: propulsion.",
  },
  {
    t: "Precise engineering.",
    d: "Small engines leave no margin for sloppy work. We design, build and measure carefully.",
  },
  {
    t: "Honest product claims.",
    d: "We state what is proven, label what is not, and never publish figures we have not measured.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHeader
        compact
        label="About us"
        title="An Indian aerospace company, starting with propulsion."
        lead="A newly registered Indian aerospace company in Ranchi, Jharkhand, developing mini jet engines and engine control units at the prototype stage."
      >
        <div className="mt-5">
          <ButtonLink href="#founders" variant="secondary" className="w-full sm:w-auto">
            Meet the founders
          </ButtonLink>
        </div>
      </PageHeader>

      {/* Mission & Philosophy (2-col) */}
      <Section band="B" eyebrow="Company" compact>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="lg:border-r lg:border-white/[0.08] lg:pr-10">
            <h2 className="type-h3 text-titanium-light">Mission</h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-titanium">
              We started Vector Dynamics Aeroworks to contribute to India&rsquo;s indigenous aerospace capabilities,
              beginning with drone propulsion. We are at the beginning, and we say so plainly.
            </p>
            <dl className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {companyFacts.map((f) => (
                <div key={f.key} className="flex flex-wrap items-baseline justify-between gap-2 py-2.5">
                  <dt className="font-mono text-[0.75rem] tracking-[0.08em] text-ice uppercase">{f.key}</dt>
                  <dd className="text-[0.875rem] font-medium text-titanium-light">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="type-h3 text-titanium-light">Philosophy</h2>
            <ul className="mt-3 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {pillars.map((p) => (
                <li key={p.t} className="py-3">
                  <p className="text-[0.9375rem] font-medium text-titanium-light">{p.t}</p>
                  <p className="mt-1 text-[0.875rem] leading-relaxed text-titanium">{p.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Founders (#founders) */}
      <Section id="founders" band="A" eyebrow="Leadership" compact>
        <FoundersSpread />
      </Section>

      <CtaBand
        title="Speak with us directly."
        body="For UAV manufacturers, aerospace OEMs and engineering teams. B2B technical enquiries only."
        href="/contact"
        label="Make an Enquiry"
      />
    </>
  );
}
