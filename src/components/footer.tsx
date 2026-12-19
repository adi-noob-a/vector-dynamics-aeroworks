import Link from "next/link";
import { addressLines, company } from "@/lib/site";
import { DossierRule } from "./dossier-rule";
import { Logo } from "./logo";
import { StatusStamp } from "./status-stamp";

const programmeLinks = [
  { href: "/engines", label: "All engines" },
  { href: "/engines/as-100", label: "AS-100 · 1,000 N class" },
  { href: "/engines/as-20", label: "AS-20 · 190 N class" },
  { href: "/ecu", label: "Engine control units" },
];

const companyLinks = [
  { href: "/engineering", label: "Engineering" },
  { href: "/about", label: "About us" },
  { href: "/about#founders", label: "Founders" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/legal", label: "Legal information" },
];

export function Footer() {
  return (
    <footer className="bg-graphite text-titanium">
      <DossierRule
        index="END"
        label="Vector Dynamics Aeroworks"
        meta="Ranchi, Jharkhand, India"
        band="G"
      />

      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand block */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Vector Dynamics Aeroworks home" className="inline-block">
              <Logo size="brand" />
            </Link>
            <p className="mt-6 max-w-[36ch] text-[0.9375rem] leading-relaxed text-titanium">
              Indian aerospace propulsion: mini jet engines and engine control systems for unmanned flight.
            </p>
            <div className="mt-6">
              <StatusStamp label="Prototype programmes · In development" band="G" />
            </div>
          </div>

          {/* Link & contact columns */}
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:col-span-8 lg:grid-cols-8 lg:gap-6">
            <div className="lg:col-span-2">
              <p className="dossier-label text-ice">Programmes</p>
              <ul className="mt-4 flex flex-col">
                {programmeLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center text-[0.9375rem] text-titanium transition-colors hover:text-titanium-light md:min-h-9"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="dossier-label text-ice">Company</p>
              <ul className="mt-4 flex flex-col">
                {companyLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center text-[0.9375rem] text-titanium transition-colors hover:text-titanium-light md:min-h-9"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1 lg:col-span-2">
              <p className="dossier-label text-ice">Legal</p>
              <ul className="mt-4 flex flex-col">
                {legalLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center text-[0.9375rem] text-titanium transition-colors hover:text-titanium-light md:min-h-9"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1 lg:col-span-2">
              <p className="dossier-label text-ice">Contact</p>
              <dl className="mt-4 space-y-4 text-[0.875rem]">
                <div>
                  <dt className="font-mono text-[0.6875rem] tracking-[0.12em] text-ice uppercase">
                    General enquiries
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={"mailto:" + company.email}
                      className="inline-flex min-h-11 items-center break-all text-titanium-light underline decoration-white/25 underline-offset-4 hover:text-blue-bright md:min-h-8"
                    >
                      {company.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.6875rem] tracking-[0.12em] text-ice uppercase">
                    Founder
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={"mailto:" + company.founderEmail}
                      className="inline-flex min-h-11 items-center break-all text-titanium-light underline decoration-white/25 underline-offset-4 hover:text-blue-bright md:min-h-8"
                    >
                      {company.founderEmail}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.6875rem] tracking-[0.12em] text-ice uppercase">
                    Phone
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={company.phoneHref}
                      className="inline-flex min-h-11 items-center font-mono text-titanium-light underline decoration-white/25 underline-offset-4 hover:text-blue-bright md:min-h-8"
                    >
                      {company.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.6875rem] tracking-[0.12em] text-ice uppercase">
                    Location
                  </dt>
                  <dd className="mt-1 text-titanium not-italic">
                    <address className="not-italic leading-relaxed">
                      <span className="block text-titanium-light">
                        {company.address.city}, {company.address.region}, {company.address.country}
                      </span>
                      <span className="mt-1 block text-[0.8125rem] text-ice">
                        {addressLines[0]}, {addressLines[1]}
                      </span>
                    </address>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Bottom legal strip */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.12] pt-6 font-mono text-[0.75rem] leading-relaxed text-ice md:flex-row md:items-center md:justify-between">
          <p>© 2026 {company.legalName}. Registered in India.</p>
          <p>All engine programmes are prototypes in development. All imagery is illustrative.</p>
        </div>
      </div>
    </footer>
  );
}
