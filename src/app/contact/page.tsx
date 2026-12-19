import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
import { ContactFormWithParams } from "@/components/contact-form-with-params";
import { EngagementPath } from "@/components/engagement-path";
import { Section } from "@/components/section";
import { PageHeader } from "@/components/ui";
import { founders } from "@/lib/founders";
import { pageMetadata } from "@/lib/metadata";
import { addressLines, company } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact and enquiries",
  description:
    "Enquire about the AS-100 and AS-20 mini jet engine programmes, engine control units or engineering collaboration with Vector Dynamics Aeroworks.",
  path: "/contact",
});

const metaStrip = [
  { key: "Response", value: "By email" },
  { key: "Type", value: "B2B technical enquiry" },
  { key: "Stage", value: "Prototype programmes" },
  { key: "Location", value: "Ranchi, India" },
] as const;

export default function ContactPage() {
  const primaryFounder = founders[0];

  return (
    <>
      <PageHeader
        label="Contact"
        title="Make an enquiry."
        lead="For UAV manufacturers, aerospace OEMs, propulsion developers and engineering teams. Tell us what you are building and what you need."
        metaStrip={metaStrip}
      />

      {/* § 01 Enquiry (Band A) */}
      <Section band="A" index="01" label="Technical enquiry" meta="Direct with the VDA team">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Contact aside (cols 1-4) */}
          <aside className="divide-y divide-white/[0.12] border-y border-white/[0.12] lg:col-span-4">
            <div className="py-5">
              <h2 className="dossier-label text-ice">General enquiries</h2>
              <a
                href={"mailto:" + company.email}
                className="mt-2 inline-flex min-h-11 items-center break-all font-mono text-[0.9375rem] text-titanium-light underline decoration-white/30 underline-offset-4 transition-colors hover:text-blue-bright"
              >
                {company.email}
              </a>
            </div>

            {primaryFounder ? (
              <div className="py-5">
                <h2 className="dossier-label text-ice">Founder · Direct</h2>
                <p className="mt-2 text-base font-medium text-titanium-light">
                  {primaryFounder.name}, {primaryFounder.role}
                </p>
                <a
                  href={"mailto:" + primaryFounder.email}
                  className="mt-1 inline-flex min-h-11 items-center break-all font-mono text-[0.9375rem] text-titanium-light underline decoration-white/30 underline-offset-4 transition-colors hover:text-blue-bright"
                >
                  {primaryFounder.email}
                </a>
              </div>
            ) : null}

            <div className="py-5">
              <h2 className="dossier-label text-ice">Phone</h2>
              <a
                href={company.phoneHref}
                className="mt-2 inline-flex min-h-11 items-center font-mono text-[0.9375rem] text-titanium-light underline decoration-white/30 underline-offset-4 transition-colors hover:text-blue-bright"
              >
                {company.phoneDisplay}
              </a>
            </div>

            <div className="py-5">
              <h2 className="dossier-label text-ice">Business correspondence</h2>
              <address className="mt-2 text-[0.9375rem] leading-relaxed text-titanium not-italic">
                <span className="block font-medium text-titanium-light">{company.legalName}</span>
                {addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>

            <div className="py-5">
              <h2 className="dossier-label text-ice">Helpful to include</h2>
              <ul className="mt-3 space-y-2 text-[0.9375rem] text-titanium">
                <li className="flex items-start gap-3">
                  <span className="mt-3 h-px w-3 shrink-0 bg-blue" aria-hidden="true" />
                  <span>Your platform or application</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-3 h-px w-3 shrink-0 bg-blue" aria-hidden="true" />
                  <span>Thrust class or control requirement</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-3 h-px w-3 shrink-0 bg-blue" aria-hidden="true" />
                  <span>Expected timeline and quantities</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-3 h-px w-3 shrink-0 bg-blue" aria-hidden="true" />
                  <span>Integration constraints you already know</span>
                </li>
              </ul>
            </div>
          </aside>

          {/* Form panel (cols 5-12) */}
          <div className="lg:col-span-8">
            <Suspense fallback={<ContactForm />}>
              <ContactFormWithParams />
            </Suspense>
          </div>
        </div>
      </Section>

      {/* § 02 Engagement (Band B) */}
      <Section band="B" index="02" label="How we work" meta="Three-step engagement path">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-h2 text-titanium-light">What happens after you write.</h2>
          </div>
          <div className="lg:col-span-8">
            <EngagementPath band="B" compact showCta={false} />
          </div>
        </div>
      </Section>
    </>
  );
}
