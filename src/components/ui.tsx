import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { company } from "@/lib/site";
import { siteImages } from "@/lib/products";
import { DossierRule } from "./dossier-rule";
import { StatusStamp, type BandTone } from "./status-stamp";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={"inline-block font-mono transition-transform duration-200 group-hover:translate-x-[3px] " + className}
    >
      →
    </span>
  );
}

export function StatusPill({
  label = "Prototype · In development",
  band = "A",
  className = "",
}: {
  label?: string;
  band?: BandTone;
  className?: string;
}) {
  return <StatusStamp label={label} band={band} className={className} />;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "secondary-light";
  className?: string;
  external?: boolean;
}) {
  const base =
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[2px] px-6 text-[0.9375rem] font-medium transition-colors duration-200";
  const styles =
    variant === "primary"
      ? "bg-blue-deep text-white hover:bg-blue-press active:bg-blue-press"
      : variant === "secondary-light"
        ? "border border-[rgba(10,18,34,0.28)] bg-transparent text-ink hover:border-ink"
        : "border border-white/30 bg-transparent text-titanium-light hover:border-white/60";

  if (external || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={base + " " + styles + " " + className}>
        {children}
        <Arrow />
      </a>
    );
  }

  return (
    <Link href={href} className={base + " " + styles + " " + className}>
      {children}
      <Arrow />
    </Link>
  );
}

export function PageHeader({
  label,
  title,
  lead,
  stamp,
  breadcrumb,
  metaStrip,
  backgroundHero = false,
  compact = false,
  children,
}: {
  label: string;
  title: string;
  lead?: string;
  stamp?: string;
  breadcrumb?: { label: string; href: string; current: string };
  metaStrip?: readonly { key: string; value: string }[];
  backgroundHero?: boolean;
  compact?: boolean;
  children?: ReactNode;
}) {
  return (
    <header className="band-a relative isolate overflow-hidden border-b border-white/[0.08]">
      {backgroundHero ? (
        <>
          <Image
            src={siteImages.heroBg.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-[72%_center] opacity-40"
          />
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(5,11,22,0.94)_0%,rgba(5,11,22,0.78)_55%,rgba(5,11,22,0.45)_100%)]"
            aria-hidden="true"
          />
        </>
      ) : null}

      <div className={"container-x " + (compact ? "pt-14 pb-12 md:pt-20 md:pb-16" : "pt-16 pb-14 md:pt-28 md:pb-20")}>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.12] pb-4">
          <div className="flex items-center gap-4">
            <span className="dossier-label text-blue">§ 00</span>
            {breadcrumb ? (
              <nav aria-label="Breadcrumb" className="dossier-label flex items-center gap-2 text-ice">
                <Link href={breadcrumb.href} className="inline-flex min-h-11 items-center px-1 hover:text-titanium-light">
                  {breadcrumb.label}
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-titanium-light">{breadcrumb.current}</span>
              </nav>
            ) : (
              <span className="dossier-label text-ice">{label}</span>
            )}
          </div>
          {stamp ? <StatusStamp label={stamp} band="A" /> : null}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <h1 className="type-page-h1 text-titanium-light">{title}</h1>
            {lead ? (
              <p className="type-lead mt-6 max-w-[58ch] text-titanium">{lead}</p>
            ) : null}
            {children}
          </div>
        </div>

        {metaStrip && metaStrip.length > 0 ? (
          <dl className="mt-12 grid grid-cols-2 border-t border-white/[0.12] sm:grid-cols-4">
            {metaStrip.map((item, i) => (
              <div
                key={item.key}
                className={
                  "border-b border-white/[0.08] py-4 pr-4 sm:border-b-0 " +
                  (i > 0 ? "sm:border-l sm:border-white/[0.08] sm:pl-5" : "")
                }
              >
                <dt className="dossier-label text-ice">{item.key}</dt>
                <dd className="mt-1.5 font-mono text-sm font-medium text-titanium-light uppercase">{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>

      {backgroundHero ? (
        <p className="pointer-events-none absolute right-[clamp(1.25rem,4vw,4rem)] bottom-3 font-mono text-[0.75rem] text-ice">
          {siteImages.heroBg.caption}
        </p>
      ) : null}
    </header>
  );
}

export function CtaBand({
  title = "Discuss your propulsion requirement.",
  body = "Whether you are evaluating the AS-100 or AS-20 programmes, looking for an engine control unit, or exploring an engineering collaboration, we welcome direct enquiries.",
  href = "/contact",
  label = "Make an enquiry",
}: {
  title?: string;
  body?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="band-b">
      <DossierRule index="ENQ" label="Enquiries" meta="B2B Technical Discussion" band="B" />
      <div className="container-x section-pad">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="type-h2 text-titanium-light">{title}</h2>
            <p className="type-lead mt-5 max-w-[56ch] text-titanium">{body}</p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
            <ButtonLink href={href} className="w-full sm:w-auto">
              {label}
            </ButtonLink>
            <p className="font-mono text-[0.8125rem] text-ice">
              or email{" "}
              <a
                href={"mailto:" + company.email}
                className="inline-flex min-h-11 items-center text-titanium-light underline decoration-white/30 underline-offset-4 transition-colors hover:text-blue-bright hover:decoration-blue-bright"
              >
                {company.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
