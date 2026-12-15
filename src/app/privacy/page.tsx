import { pageMetadata } from "@/lib/metadata";
import { addressLines, company } from "@/lib/site";
import { PageHero } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description:
    "How Vector Dynamics Aeroworks Private Limited handles personal data submitted through this website, under India's Digital Personal Data Protection Act, 2023.",
  path: "/privacy",
});

const mail = (
  <a href={"mailto:" + company.email} className="text-blue-bright underline underline-offset-4">
    {company.email}
  </a>
);

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" lead="Last updated: 15 December 2026" />
      <article className="container-x max-w-3xl space-y-10 py-20 leading-relaxed text-titanium [&_h2]:display [&_h2]:text-2xl [&_h2]:font-medium [&_p]:mt-4 [&_p]:text-muted [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:text-muted">
        <section>
          <h2>Who we are</h2>
          <p>
            This website is operated by {company.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), a company based in Ranchi, Jharkhand,
            India. For the personal data described in this policy we act as the Data Fiduciary under India&rsquo;s Digital Personal
            Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;) and the rules made under it.
          </p>
        </section>

        <section>
          <h2>What we collect</h2>
          <p>When you submit the enquiry form, we collect the information you enter:</p>
          <ul>
            <li>Name, company or organisation, and email address</li>
            <li>Phone number (optional)</li>
            <li>Enquiry type, product of interest and your message</li>
          </ul>
          <p>
            When you visit the website, our hosting provider processes technical data such as IP address, browser type and request
            logs for security and reliability. We use your IP address briefly to limit abusive form submissions. We do not use
            advertising or analytics cookies.
          </p>
        </section>

        <section>
          <h2>Purpose and basis</h2>
          <p>
            You provide your personal data voluntarily when you submit an enquiry. We process it only for the purpose for which you
            provided it:
          </p>
          <ul>
            <li>To respond to your enquiry and follow up on related business discussions.</li>
            <li>To protect the website and the enquiry service from spam and abuse.</li>
          </ul>
          <p>We do not sell your personal data and do not use it for unrelated marketing.</p>
        </section>

        <section>
          <h2>Data processors</h2>
          <p>We use the following service providers, who process personal data on our behalf only to provide their services:</p>
          <ul>
            <li>
              <strong className="text-titanium">Resend</strong> &mdash; email delivery of enquiry form submissions to our inbox.
            </li>
            <li>
              <strong className="text-titanium">Vercel</strong> &mdash; website hosting, including server logs.
            </li>
          </ul>
          <p>These providers may process data outside India, subject to any restrictions notified under the DPDP Act.</p>
        </section>

        <section>
          <h2>Retention</h2>
          <p>
            We keep enquiry data for up to 24 months from your last communication with us, unless a continuing business relationship
            requires us to keep it longer, or the law requires us to retain it. After that we delete it.
          </p>
        </section>

        <section>
          <h2>Your rights</h2>
          <p>Under the DPDP Act you have the right to:</p>
          <ul>
            <li>Obtain a summary of the personal data we process about you and the processing activities involved.</li>
            <li>Have inaccurate or incomplete data corrected, completed or updated.</li>
            <li>Have your personal data erased where it is no longer needed for the purpose it was provided for.</li>
            <li>Withdraw consent you have given, with effect for future processing.</li>
            <li>
              Nominate another individual to exercise your rights on your behalf in the event of your death or incapacity.
            </li>
            <li>Have your grievances addressed by us (see below).</li>
          </ul>
          <p>To exercise any of these rights, email us at {mail}.</p>
        </section>

        <section>
          <h2>Grievance redressal</h2>
          <p>
            If you have a concern about how we handle your personal data, contact us at {mail}. We will acknowledge your grievance
            and aim to respond within 30 days.
          </p>
          <p>
            If you are not satisfied with our response, you have the right to complain to the Data Protection Board of India, after
            first using our grievance process.
          </p>
        </section>

        <section>
          <h2>Children&rsquo;s data</h2>
          <p>
            This website is intended for businesses and professionals. It is not directed at children (under 18), and we do not
            knowingly collect their personal data. If you believe a child has sent us personal data, contact us and we will delete it.
          </p>
        </section>

        <section>
          <h2>Security</h2>
          <p>
            We use reasonable security safeguards, including encrypted connections (HTTPS) and limited access to enquiry data, to
            protect personal data against breach.
          </p>
        </section>

        <section>
          <h2>Changes to this policy</h2>
          <p>We may update this policy from time to time. The date at the top shows when it was last updated.</p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            {company.legalName}
            <br />
            {addressLines.join(", ")}
            <br />
            Email: {mail}
            <br />
            Phone: {company.phoneDisplay}
          </p>
        </section>
      </article>
    </>
  );
}
