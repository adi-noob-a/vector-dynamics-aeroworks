import { PageHeader } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { addressLines, company } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description:
    "How Vector Dynamics Aeroworks Private Limited handles personal data submitted through this website, under India's Digital Personal Data Protection Act, 2023.",
  path: "/privacy",
});

const mail = (
  <a
    href={"mailto:" + company.email}
    className="text-titanium-light underline decoration-white/30 underline-offset-4 hover:text-blue-bright"
  >
    {company.email}
  </a>
);

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        compact
        label="Legal"
        title="Privacy policy"
        lead="Last updated: 15 December 2026"
      />

      <article className="band-a">
        <div className="container-x pt-6 pb-8 lg:pt-7 lg:pb-10">
          <div className="divide-y divide-white/[0.12] border-y border-white/[0.12] lg:grid lg:grid-cols-2 lg:gap-x-12 lg:divide-y-0 lg:border-t-0">
            <section className="py-4 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">01</span>
                <h2 className="type-h3 text-titanium-light">Who we are</h2>
              </div>
              <p className="mt-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                This website is operated by {company.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), a company based
                in Ranchi, Jharkhand, India. For the personal data described in this policy we act as the Data Fiduciary
                under India&rsquo;s Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;) and the rules
                made under it.
              </p>
            </section>

            <section className="py-4 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">02</span>
                <h2 className="type-h3 text-titanium-light">What we collect</h2>
              </div>
              <div className="mt-2 space-y-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                <p>When you submit the enquiry form, we collect the information you enter:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Name, company or organisation, and email address</li>
                  <li>Phone number (optional)</li>
                  <li>Enquiry type, product of interest and your message</li>
                </ul>
                <p>
                  When you visit the website, our hosting provider processes technical data such as IP address, browser
                  type and request logs for security and reliability. We use your IP address briefly to limit abusive
                  form submissions. We do not use advertising or analytics cookies.
                </p>
              </div>
            </section>

            <section className="py-4 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">03</span>
                <h2 className="type-h3 text-titanium-light">Purpose and basis</h2>
              </div>
              <div className="mt-2 space-y-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                <p>
                  You provide your personal data voluntarily when you submit an enquiry. We process it only for the
                  purpose for which you provided it:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>To respond to your enquiry and follow up on related business discussions.</li>
                  <li>To protect the website and the enquiry service from spam and abuse.</li>
                </ul>
                <p>We do not sell your personal data and do not use it for unrelated marketing.</p>
              </div>
            </section>

            <section className="py-4 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">04</span>
                <h2 className="type-h3 text-titanium-light">Data processors</h2>
              </div>
              <div className="mt-2 space-y-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                <p>
                  We use the following service providers, who process personal data on our behalf only to provide their
                  services:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    <strong className="text-titanium-light">Resend</strong> &mdash; email delivery of enquiry form
                    submissions to our inbox.
                  </li>
                  <li>
                    <strong className="text-titanium-light">Vercel</strong> &mdash; website hosting, including server
                    logs.
                  </li>
                </ul>
                <p>
                  These providers may process data outside India, subject to any restrictions notified under the DPDP
                  Act.
                </p>
              </div>
            </section>

            <section className="py-4 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">05</span>
                <h2 className="type-h3 text-titanium-light">Retention</h2>
              </div>
              <p className="mt-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                We keep enquiry data for up to 24 months from your last communication with us, unless a continuing
                business relationship requires us to keep it longer, or the law requires us to retain it. After that we
                delete it.
              </p>
            </section>

            <section className="py-4 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">06</span>
                <h2 className="type-h3 text-titanium-light">Your rights</h2>
              </div>
              <div className="mt-2 space-y-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                <p>Under the DPDP Act you have the right to:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Obtain a summary of the personal data we process about you and the processing activities involved.</li>
                  <li>Have inaccurate or incomplete data corrected, completed or updated.</li>
                  <li>Have your personal data erased where it is no longer needed for the purpose it was provided for.</li>
                  <li>Withdraw consent you have given, with effect for future processing.</li>
                  <li>
                    Nominate another individual to exercise your rights on your behalf in the event of your death or
                    incapacity.
                  </li>
                  <li>Have your grievances addressed by us (see below).</li>
                </ul>
                <p>To exercise any of these rights, email us at {mail}.</p>
              </div>
            </section>

            <section className="py-4 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">07</span>
                <h2 className="type-h3 text-titanium-light">Grievance redressal</h2>
              </div>
              <div className="mt-2 space-y-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                <p>
                  If you have a concern about how we handle your personal data, contact us at {mail}. We will
                  acknowledge your grievance and aim to respond within 30 days.
                </p>
                <p>
                  If you are not satisfied with our response, you have the right to complain to the Data Protection
                  Board of India, after first using our grievance process.
                </p>
              </div>
            </section>

            <section className="py-4 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">08</span>
                <h2 className="type-h3 text-titanium-light">Children&rsquo;s data</h2>
              </div>
              <p className="mt-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                This website is intended for businesses and professionals. It is not directed at children (under 18),
                and we do not knowingly collect their personal data. If you believe a child has sent us personal data,
                contact us and we will delete it.
              </p>
            </section>

            <section className="py-4 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">09</span>
                <h2 className="type-h3 text-titanium-light">Security</h2>
              </div>
              <p className="mt-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                We use reasonable security safeguards, including encrypted connections (HTTPS) and limited access to
                enquiry data, to protect personal data against breach.
              </p>
            </section>

            <section className="py-4 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">10</span>
                <h2 className="type-h3 text-titanium-light">Changes to this policy</h2>
              </div>
              <p className="mt-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                We may update this policy from time to time. The date at the top shows when it was last updated.
              </p>
            </section>

            <section className="py-4 lg:col-span-2 lg:border-t lg:border-white/[0.12] lg:py-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-index text-blue">11</span>
                <h2 className="type-h3 text-titanium-light">Contact</h2>
              </div>
              <p className="mt-2 text-[0.9375rem] leading-[1.5] text-titanium lg:leading-[1.55]">
                {company.legalName} &middot; {addressLines.join(", ")}
                <br />
                Email: {mail} &middot; Phone:{" "}
                <a
                  href={company.phoneHref}
                  className="text-titanium-light underline decoration-white/30 underline-offset-4 hover:text-blue-bright"
                >
                  {company.phoneDisplay}
                </a>
              </p>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
