import Link from "next/link";
import Image from "next/image";
import { Logo } from "./logo";
import { bg } from "@/lib/products";
import { addressLines, company } from "@/lib/site";

const groups = [
  {
    title: "Products",
    links: [
      { href: "/engines", label: "All engines" },
      { href: "/engines/as-100", label: "AS-100 · 1,000 N class" },
      { href: "/engines/as-20", label: "AS-20 · 190 N class" },
      { href: "/ecu", label: "Engine control units" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/engineering", label: "Engineering" },
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/legal", label: "Legal information" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-navy">
      <Image src={bg.titanium.src} alt="" fill sizes="100vw" className="pointer-events-none object-cover opacity-30" />
      <div className="relative">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-3">
          <Logo size="brand" className="!h-24" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
            Indian aerospace propulsion: mini jet engines and engine control systems for unmanned flight.
          </p>
        </div>

        {groups.map((g) => (
          <div key={g.title} className="md:col-span-2">
            <h2 className="eyebrow">{g.title}</h2>
            <ul className="mt-4 space-y-1 text-sm md:mt-5 md:space-y-3">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center text-titanium/90 transition-colors hover:text-silver md:min-h-0">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="md:col-span-3">
          <h2 className="eyebrow">Contact</h2>
          <ul className="mt-4 space-y-1 text-sm text-muted">
            <li>
              <a href={"mailto:" + company.email} className="inline-flex min-h-11 items-center break-all text-titanium/90 transition-colors hover:text-silver">
                {company.email}
              </a>
            </li>
            <li>
              <a href={company.phoneHref} className="inline-flex min-h-11 items-center text-titanium/90 transition-colors hover:text-silver">
                {company.phoneDisplay}
              </a>
            </li>
            <li>
              <address className="not-italic leading-relaxed">
                {addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="container-x flex flex-col gap-3 py-6 text-[0.8125rem] text-ice md:flex-row md:items-center md:justify-between">
          <p>© 2026 {company.legalName}. Registered in India.</p>
          <p>All engine programmes are prototypes in development. All imagery is illustrative.</p>
        </div>
      </div>
      </div>
    </footer>
  );
}
