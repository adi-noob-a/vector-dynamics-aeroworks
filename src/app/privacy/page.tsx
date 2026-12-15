import { pageMetadata } from "@/lib/metadata";
import { company } from "@/lib/site";
import { PageHero } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "How Vector Dynamics Aeroworks Private Limited handles personal data submitted through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" lead="Last updated: 15 December 2026" />
      <article className="container-x max-w-3xl space-y-10 py-20 leading-relaxed text-titanium [&_h2]:display [&_h2]:text-2xl [&_h2]:font-medium [&_p]:mt-4 [&_p]:text-muted [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:text-muted">
        <section><h2>Who we are</h2><p>This website is operated by {company.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), a company registered in India. This policy explains how we handle personal data submitted through this website, in line with India&rsquo;s Digital Personal Data Protection Act, 2023.</p></section>
        <section><h2>What we collect</h2><p>When you submit the enquiry form, we collect the information you enter: name, company, email address, phone number (optional), enquiry type, product of interest and your message. Our hosting provider may also process technical data such as IP addresses in server logs for security and reliability. We use your IP address briefly to limit abusive submissions.</p></section>
        <section><h2>How we use it</h2><ul><li>To respond to your enquiry and follow up on related business discussions.</li><li>To protect the website from spam and abuse.</li></ul><p>We do not sell your data, and we do not use it for unrelated marketing without your consent.</p></section>
        <section><h2>Cookies and tracking</h2><p>This website does not use advertising or analytics cookies.</p></section>
        <section><h2>Service providers</h2><p>Enquiries are delivered to us by email using a third-party email delivery service, and the website is hosted by a third-party hosting provider. These providers process data on our behalf only to provide their services and may process it outside India.</p></section>
        <section><h2>Retention</h2><p>We keep enquiry correspondence for as long as needed to handle your enquiry and any resulting business relationship, and then delete it unless we are required to keep it by law.</p></section>
        <section><h2>Your rights</h2><p>You may ask to access, correct or erase your personal data, or withdraw consent, by emailing <a className="text-silver underline underline-offset-4" href={"mailto:" + company.email}>{company.email}</a>. You may also raise a grievance with us at the same address.</p></section>
        <section><h2>Changes</h2><p>We may update this policy. The date at the top shows when it last changed.</p></section>
      </article>
    </>
  );
}
