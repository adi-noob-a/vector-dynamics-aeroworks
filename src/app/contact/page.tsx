import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
import { ContactFormWithParams } from "@/components/contact-form-with-params";
import { Section } from "@/components/section";
import { PageHeader } from "@/components/ui";
import { founders } from "@/lib/founders";
import { pageMetadata } from "@/lib/metadata";
import { addressLines, company } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact and enquiries",
  description:
    "Enquire about AS-100 and AS-20 mini jet engines, engine control units, investment, academic collaboration, government engagement or manufacturing partnerships with Vector Dynamics Aeroworks.",
  path: "/contact",
});

export default function ContactPage() {
  const primaryFounder = founders[0];

  return (
    <>
      <PageHeader
        compact
        label="Contact"
        title="Make an enquiry."
        lead="For UAV manufacturers, aerospace OEMs, investors, academic institutions, government bodies and manufacturing partners. Tell us what you are working on and how we can collaborate."
      />

      <Section band="A" compact>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Form panel LEFT */}
          <div className="lg:col-span-7">
            <Suspense fallback={<ContactForm />}>
              <ContactFormWithParams />
            </Suspense>
          </div>

          {/* Contact details RIGHT */}
          <aside className="rounded-sm border border-white/10 bg-graphite-card p-5 lg:col-span-5">
            <div className="divide-y divide-white/[0.08]">
              <div className="pb-3.5">
                <h2 className="eyebrow text-ice">General enquiries</h2>
                <a
                  href={"mailto:" + company.email}
                  className="mt-1 inline-flex min-h-11 items-center break-all font-mono text-[0.875rem] text-titanium-light transition-colors hover:text-blue-bright"
                >
                  {company.email}
                </a>
              </div>

              {primaryFounder ? (
                <div className="py-3.5">
                  <h2 className="eyebrow text-ice">Founder · Direct</h2>
                  <p className="mt-1.5 text-[0.9375rem] font-medium text-titanium-light">
                    {primaryFounder.name}, {primaryFounder.role}
                  </p>
                  <a
                    href={"mailto:" + primaryFounder.email}
                    className="inline-flex min-h-11 items-center break-all font-mono text-[0.875rem] text-titanium-light transition-colors hover:text-blue-bright"
                  >
                    {primaryFounder.email}
                  </a>
                </div>
              ) : null}

              <div className="py-3.5">
                <h2 className="eyebrow text-ice">Phone</h2>
                <a
                  href={company.phoneHref}
                  className="mt-1 inline-flex min-h-11 items-center font-mono text-[0.875rem] text-titanium-light transition-colors hover:text-blue-bright"
                >
                  {company.phoneDisplay}
                </a>
              </div>

              <div className="py-3.5">
                <h2 className="eyebrow text-ice">Business correspondence</h2>
                <address className="mt-1.5 text-[0.875rem] leading-relaxed text-titanium not-italic">
                  <span className="block font-medium text-titanium-light">{company.legalName}</span>
                  {addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
            </div>

            <p className="mt-3 border-t border-white/[0.08] pt-3.5 font-mono text-[0.75rem] leading-relaxed text-ice">
              Send requirement → Scoping discussion → Evaluation alignment
            </p>
          </aside>
        </div>
      </Section>
    </>
  );
}
