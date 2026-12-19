import { PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { addressLines, company } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Legal information",
  description: "Company information, terms of use and disclaimers for the Vector Dynamics Aeroworks website.",
  path: "/legal",
});

export default function LegalPage() {
  return (
    <>
      <PageHeader
        compact
        label="Legal"
        title="Legal information"
        lead="Company information, terms of use and important disclaimers."
      />

      <article className="band-a">
        <div className="container-x pt-6 pb-8 lg:pt-7 lg:pb-10">
          <div className="divide-y divide-white/[0.12] border-y border-white/[0.12] lg:grid lg:grid-cols-2 lg:gap-x-12 lg:divide-y-0 lg:border-t-0">
            <section className="py-4 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">01</span>
                <h2 className="type-h3 text-titanium-light">Company information</h2>
              </div>
              <div className="mt-2 space-y-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                <p>{company.legalName} is a private limited company registered in India.</p>
                <p>
                  Business correspondence address: {addressLines.join(", ")}
                </p>
                <p>
                  Email:{" "}
                  <a
                    className="text-titanium-light underline decoration-white/30 underline-offset-4 hover:text-blue-bright"
                    href={"mailto:" + company.email}
                  >
                    {company.email}
                  </a>{" "}
                  · Phone:{" "}
                  <a
                    className="text-titanium-light underline decoration-white/30 underline-offset-4 hover:text-blue-bright"
                    href={company.phoneHref}
                  >
                    {company.phoneDisplay}
                  </a>
                </p>
              </div>
            </section>

            <section className="py-4 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">02</span>
                <h2 className="type-h3 text-titanium-light">Development status</h2>
              </div>
              <div className="mt-2 space-y-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                <p>
                  The AS-100 and AS-20 engines are development programmes at the prototype stage. They are not
                  production-ready and are not offered for sale as production units. Our engine control unit offerings
                  are also under development. Nothing on this website is an offer to sell, a warranty, or a statement of
                  certified performance.
                </p>
                <p>
                  Thrust classes describe the class each programme is being developed for. They are not validated
                  performance figures. Detailed specifications will be published only after validation.
                </p>
              </div>
            </section>

            <section className="py-4 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">03</span>
                <h2 className="type-h3 text-titanium-light">Imagery</h2>
              </div>
              <div className="mt-2 space-y-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                <p>
                  All imagery on this website is illustrative. Images captioned &ldquo;Illustrative concept — not the
                  actual product&rdquo;, &ldquo;Illustrative imagery&rdquo; and the illustrative schematics are not
                  photographs or CAD renders of our products, and do not depict our facilities. When real imagery is
                  published, it will be labelled as either a &ldquo;CAD render&rdquo; (a digital design model) or a
                  &ldquo;Photograph of prototype&rdquo; (development hardware).
                </p>
              </div>
            </section>

            <section className="py-4 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">04</span>
                <h2 className="type-h3 text-titanium-light">Intellectual property</h2>
              </div>
              <div className="mt-2 space-y-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                <p>
                  Intellectual property ownership and commercialisation arrangements for the products described on this
                  website are still being finalised. Nothing on this website should be read as a claim of ownership of
                  any patent, design or other intellectual property right in those products. Website text and graphics
                  may not be reproduced without permission.
                </p>
              </div>
            </section>

            <section className="py-4 lg:col-span-2 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">05</span>
                <h2 className="type-h3 text-titanium-light">Terms of use</h2>
              </div>
              <div className="mt-2 space-y-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                <p>
                  Information on this website is provided in good faith for general information and may change without
                  notice. To the extent permitted by law, we are not liable for any loss arising from reliance on it.
                  Any supply, development or collaboration will be governed by a separate written agreement. These terms
                  are governed by the laws of India.
                </p>
              </div>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
