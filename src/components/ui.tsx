import Link from "next/link";
import type { ReactNode } from "react";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  const base =
    "group inline-flex items-center justify-center gap-3 px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 ";
  const styles =
    variant === "primary"
      ? "bg-silver text-midnight hover:bg-white"
      : "border border-white/20 text-silver hover:border-electric hover:bg-electric/10";
  return (
    <Link href={href} className={base + styles + " " + className}>
      {children}
      <Arrow />
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={"h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 " + className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M1 8h13M9 3l5 5-5 5" />
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <div className={"max-w-3xl " + className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display mt-5 text-3xl leading-[1.1] font-medium md:text-[2.75rem]">{title}</h2>
      {lead ? <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">{lead}</p> : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06]">
      <div className="absolute inset-0 grid-bg opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div
        className="absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-electric/10 blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-x relative pt-20 pb-16 md:pt-28 md:pb-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display mt-6 max-w-4xl text-4xl leading-[1.05] font-medium md:text-6xl">{title}</h1>
        {lead ? <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}

export function StatusPill({ children = "Prototype development" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 border border-amber-300/30 bg-amber-300/[0.07] px-3 py-1.5 font-mono text-[0.68rem] tracking-[0.14em] text-amber-200 uppercase">
      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-300" />
      </span>
      {children}
    </span>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[0.78rem] text-muted">
      <span className="h-px w-4 bg-muted/60" aria-hidden="true" />
      {children}
    </span>
  );
}

export function CtaBand({
  title = "Discuss your propulsion requirement.",
  body = "Tell us about your platform, the thrust class you need and your timeline. We will respond honestly about where our programmes are and how we can help.",
  href = "/contact",
  label = "Make an enquiry",
}: {
  title?: string;
  body?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-navy">
      <div className="absolute inset-0 grid-bg opacity-50" aria-hidden="true" />
      <div
        className="absolute bottom-[-20rem] left-1/2 h-[32rem] w-[60rem] -translate-x-1/2 rounded-full bg-electric/15 blur-[140px]"
        aria-hidden="true"
      />
      <div className="container-x relative flex flex-col gap-10 py-20 md:flex-row md:items-end md:justify-between md:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">Enquiries</p>
          <h2 className="display mt-5 text-3xl leading-tight font-medium md:text-5xl">{title}</h2>
          <p className="mt-6 text-muted md:text-lg">{body}</p>
        </div>
        <ButtonLink href={href} className="shrink-0">
          {label}
        </ButtonLink>
      </div>
    </section>
  );
}
