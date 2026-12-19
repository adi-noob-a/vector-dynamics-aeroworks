import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { company } from "@/lib/site";
import { siteImages } from "@/lib/products";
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
        : "border border-white/25 bg-transparent text-titanium-light hover:border-white/55";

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
  backgroundHero = false,
  compact = false,
  children,
}: {
  label: string;
  title: string;
  lead?: string;
  stamp?: string;
  breadcrumb?: { label: string; href: string; current: string };
  backgroundHero?: boolean;
  compact?: boolean;
  children?: ReactNode;
}) {
  return (
    <header className="band-a relative isolate overflow-hidden">
      {backgroundHero ? (
        <>
          <Image
            src={siteImages.heroBg.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-[72%_center] opacity-35"
          />
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(6,10,18,0.94)_0%,rgba(6,10,18,0.8)_55%,rgba(6,10,18,0.48)_100%)]"
            aria-hidden="true"
          />
        </>
      ) : null}

      <div className={"container-x " + (compact ? "pt-7 pb-5 md:pt-10 md:pb-8" : "pt-8 pb-6 md:pt-12 md:pb-10")}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          {breadcrumb ? (
            <nav aria-label="Breadcrumb" className="eyebrow md:text-xs flex items-center gap-2 text-ice">
              <Link href={breadcrumb.href} className="inline-flex min-h-11 items-center px-1 hover:text-titanium-light">
                {breadcrumb.label}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-titanium-light">{breadcrumb.current}</span>
            </nav>
          ) : (
            <span className="eyebrow md:text-xs text-ice">{label}</span>
          )}
          {stamp ? <StatusStamp label={stamp} band="A" /> : null}
        </div>

        <div className="mt-4 max-w-[56rem]">
          <h1 className="type-page-h1 text-titanium-light">{title}</h1>
          {lead ? (
            <p className="type-lead mt-3 max-w-[60ch] text-titanium">{lead}</p>
          ) : null}
          {children}
        </div>
      </div>

      {backgroundHero ? (
        <p className="pointer-events-none absolute right-[clamp(1.25rem,4vw,4rem)] bottom-2.5 font-mono text-[0.75rem] text-ice">
          {siteImages.heroBg.caption}
        </p>
      ) : null}
    </header>
  );
}

export function CtaBand({
  title = "Discuss your propulsion requirement.",
  body = "B2B technical enquiries only.",
  href = "/contact",
  label = "Make an Enquiry",
}: {
  title?: string;
  body?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="band-b border-t border-white/[0.08]">
      <div className="container-x py-8 md:py-10">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="text-[1.5rem] leading-[1.15] font-medium tracking-[-0.025em] text-titanium-light md:text-[1.75rem]">
              {title}
            </h2>
            <p className="mt-1.5 max-w-[56ch] text-[0.9375rem] text-titanium">{body}</p>
          </div>
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5 lg:col-span-5 lg:justify-end">
            <ButtonLink href={href} className="w-full sm:w-auto">
              {label}
            </ButtonLink>
            <a
              href={"mailto:" + company.email}
              className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-titanium-light transition-colors hover:text-blue-bright"
            >
              {company.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
