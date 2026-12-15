import { pageMetadata } from "@/lib/metadata";
import { addressLines, company } from "@/lib/site";
import { PageHero } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Legal information",
  description: "Company information, terms of use and disclaimers for the Vector Dynamics Aeroworks website.",
  path: "/legal",
});

export default function LegalPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Legal information" lead="Company information, terms of use and important disclaimers." />
      <article className="container-x max-w-3xl space-y-10 py-20 leading-relaxed text-titanium [&_h2]:display [&_h2]:text-2xl [&_h2]:font-medium [&_p]:mt-4 [&_p]:text-muted">
        <section>
          <h2>Company information</h2>
          <p>{company.legalName} is a private limited company registered in India.</p>
          <p>
            Business correspondence address:<br />
            {addressLines.join(", ")}
          </p>
          <p>Email: <a className="text-silver underline underline-offset-4" href={"mailto:" + company.email}>{company.email}</a> · Phone: <a className="text-silver underline underline-offset-4" href={company.phoneHref}>{company.phoneDisplay}</a></p>
        </section>
        <section>
          <h2>Development status</h2>
          <p>The AS-100 and AS-20 engines are development programmes at the prototype stage. They are not production-ready and are not offered for sale as production units. Our engine control unit offerings are also under development. Nothing on this website is an offer to sell, a warranty, or a statement of certified performance.</p>
          <p>Thrust classes describe the class each programme is being developed for. They are not validated performance figures. Detailed specifications will be published only after validation.</p>
        </section>
        <section>
          <h2>Imagery</h2>
          <p>All imagery on this website is illustrative. Images captioned &ldquo;Illustrative concept — not the actual product&rdquo;, &ldquo;Illustrative imagery&rdquo; and the illustrative schematics are not photographs or CAD renders of our products, and do not depict our facilities. When real imagery is published, it will be labelled as either a &ldquo;CAD render&rdquo; (a digital design model) or a &ldquo;Photograph of prototype&rdquo; (development hardware).</p>
        </section>
        <section>
          <h2>Intellectual property</h2>
          <p>Intellectual property ownership and commercialisation arrangements for the products described on this website are still being finalised. Nothing on this website should be read as a claim of ownership of any patent, design or other intellectual property right in those products. Website text and graphics may not be reproduced without permission.</p>
        </section>
        <section>
          <h2>Terms of use</h2>
          <p>Information on this website is provided in good faith for general information and may change without notice. To the extent permitted by law, we are not liable for any loss arising from reliance on it. Any supply, development or collaboration will be governed by a separate written agreement. These terms are governed by the laws of India.</p>
        </section>
      </article>
    </>
  );
}
