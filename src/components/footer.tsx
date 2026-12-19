import Link from "next/link";
import { company } from "@/lib/site";
import { Logo } from "./logo";

const programmeLinks = [
  { href: "/engines", label: "All engines" },
  { href: "/engines/as-100", label: "AS-100 · 1,000 N" },
  { href: "/engines/as-20", label: "AS-20 · 190 N" },
  { href: "/ecu", label: "Engine control units" },
];

const companyLinks = [
  { href: "/engineering", label: "Engineering" },
  { href: "/partners", label: "Partners" },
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
    <footer className="border-t border-white/[0.08] bg-obsidian text-titanium">
      <div className="container-x py-4 lg:py-6">
        <div className="grid gap-3 lg:grid-cols-12 lg:gap-6">
          {/* Brand block */}
          <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:flex-col lg:items-start lg:justify-start lg:gap-2">
            <Link href="/" aria-label="Vector Dynamics Aeroworks home" className="inline-block">
              <Logo size="footer" />
            </Link>
            <p className="font-mono text-[0.75rem] tracking-[0.04em] text-ice">
              Prototype programmes · Ranchi, India
            </p>
          </div>

          {/* Link & contact columns */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-2 sm:grid-cols-4 lg:col-span-9 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-3">
              <p className="eyebrow text-ice">Programmes</p>
              <ul className="mt-1 flex flex-col">
                {programmeLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center text-[0.875rem] text-titanium transition-colors hover:text-titanium-light md:min-h-7"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <p className="eyebrow text-ice">Company</p>
              <ul className="mt-1 flex flex-col">
                {companyLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center text-[0.875rem] text-titanium transition-colors hover:text-titanium-light md:min-h-7"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hidden sm:block lg:col-span-2">
              <p className="eyebrow text-ice">Legal</p>
              <ul className="mt-1 flex flex-col">
                {legalLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center text-[0.875rem] text-titanium transition-colors hover:text-titanium-light md:min-h-7"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 border-t border-white/[0.06] pt-2 sm:col-span-1 sm:border-t-0 sm:pt-0 lg:col-span-4">
              <p className="eyebrow text-ice">Contact</p>
              <div className="mt-0.5 flex flex-wrap gap-x-4 font-mono text-[0.8125rem] sm:mt-1 sm:flex-col">
                <a
                  href={"mailto:" + company.email}
                  className="inline-flex min-h-11 items-center break-all text-titanium-light transition-colors hover:text-blue-bright md:min-h-7"
                >
                  {company.email}
                </a>
                <a
                  href={"mailto:" + company.founderEmail}
                  className="inline-flex min-h-11 items-center break-all text-titanium transition-colors hover:text-blue-bright md:min-h-7"
                >
                  {company.founderEmail}
                </a>
                <a
                  href={company.phoneHref}
                  className="inline-flex min-h-11 items-center text-titanium transition-colors hover:text-blue-bright md:min-h-7"
                >
                  {company.phoneDisplay}
                </a>
                <p className="hidden font-sans text-[0.8125rem] text-ice sm:mt-0.5 sm:block">
                  {company.address.city}, {company.address.region}, {company.address.country}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom legal strip */}
        <div className="mt-2.5 flex flex-col gap-1 border-t border-white/[0.08] pt-2.5 font-mono text-[0.75rem] leading-snug text-ice md:mt-4 md:flex-row md:items-center md:justify-between md:pt-3">
          <div className="flex flex-wrap items-center gap-x-4 sm:hidden">
            {legalLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="inline-flex min-h-11 items-center text-titanium transition-colors hover:text-titanium-light"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <p>© 2026 {company.legalName}. Registered in India.</p>
          <p>All engine programmes are prototypes in development. All imagery is illustrative.</p>
        </div>
      </div>
    </footer>
  );
}
