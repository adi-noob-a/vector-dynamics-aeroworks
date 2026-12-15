import { Suspense } from "react";
import { pageMetadata } from "@/lib/metadata";
import { addressLines, company } from "@/lib/site";
import { ContactForm } from "@/components/contact-form";
import { ContactFormWithParams } from "@/components/contact-form-with-params";
import { PageHero } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Contact and enquiries",
  description: "Enquire about the AS-100 and AS-20 mini jet engine programmes, engine control units or engineering collaboration with Vector Dynamics Aeroworks.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        background="titanium"
        eyebrow="Contact"
        title="Make an enquiry."
        lead="For UAV manufacturers, aerospace OEMs, propulsion developers and engineering teams. Tell us what you are building and what you need."
      />
      <section className="container-x grid gap-16 py-20 lg:grid-cols-12">
        <aside className="space-y-10 lg:col-span-4">
          <div>
            <h2 className="eyebrow">Email</h2>
            <a href={"mailto:" + company.email} className="mt-3 block break-all text-lg text-silver hover:text-electric-soft">{company.email}</a>
          </div>
          <div>
            <h2 className="eyebrow">Phone</h2>
            <a href={company.phoneHref} className="mt-3 block text-lg text-silver hover:text-electric-soft">{company.phoneDisplay}</a>
          </div>
          <div>
            <h2 className="eyebrow">Business correspondence</h2>
            <address className="mt-3 leading-relaxed text-titanium not-italic">
              {company.legalName}
              {addressLines.map((l) => <span key={l} className="block">{l}</span>)}
            </address>
          </div>
          <div className="border-t border-white/[0.08] pt-8">
            <h2 className="eyebrow">Helpful to include</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>Your platform or application</li>
              <li>Thrust class or control requirement</li>
              <li>Expected timeline and quantities</li>
              <li>Integration constraints you already know</li>
            </ul>
          </div>
        </aside>
        <div className="border border-white/[0.08] bg-gradient-to-b from-navy to-midnight p-6 sm:p-10 lg:col-span-8">
          <Suspense fallback={<ContactForm />}>
            <ContactFormWithParams />
          </Suspense>
        </div>
      </section>
    </>
  );
}
