import Image from "next/image";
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
    "group inline-flex items-center justify-center gap-3 rounded px-6 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 ";
  const styles =
    variant === "primary"
      ? "bg-blue-deep text-white hover:bg-blue"
      : "border border-[rgba(201,209,218,0.28)] text-titanium hover:border-blue hover:text-titanium-light";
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
      <VectorLine className="mb-5" />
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
  background = "grid",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  background?: "grid" | "hero" | "titanium";
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06]">
      {background === "hero" ? (
        <>
          <Image
            src="/images/hero-bg.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-right opacity-70"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(5,11,22,0.96)_0%,rgba(5,11,22,0.85)_45%,rgba(5,11,22,0.35)_100%)]" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-midnight to-transparent" aria-hidden="true" />
        </>
      ) : background === "titanium" ? (
        <>
          <Image src="/images/bg-titanium.webp" alt="" fill sizes="100vw" className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(5,11,22,0.92),rgba(5,11,22,0.6))]" aria-hidden="true" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 grid-bg opacity-80 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
          <div
            className="absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,#16315F_0%,transparent_70%)] opacity-60"
            aria-hidden="true"
          />
        </>
      )}
      <div className="container-x relative pt-20 pb-16 md:pt-28 md:pb-24">
        {background === "hero" ? (
          <p className="absolute right-[clamp(1.25rem,4vw,3rem)] bottom-4 font-mono text-[0.75rem] tracking-[0.04em] text-ice">
            Illustrative imagery
          </p>
        ) : null}
        <VectorLine className="mb-5" />
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display mt-6 max-w-4xl text-4xl leading-[1.05] font-medium md:text-6xl">{title}</h1>
        {lead ? <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}

export function StatusPill({ children = "Prototype · In development" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 border border-[rgba(201,209,218,0.28)] px-2.5 py-1 font-mono text-[0.75rem] font-medium tracking-[0.12em] text-titanium-light uppercase">
      <span className="h-1.5 w-1.5 bg-blue" aria-hidden="true" />
      {children}
    </span>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[0.8125rem] text-ice">
      <span className="h-px w-4 bg-ice/60" aria-hidden="true" />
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
      <Image src="/images/bg-titanium.webp" alt="" fill sizes="100vw" className="object-cover opacity-35" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(5,11,22,0.85),rgba(5,11,22,0.55))]" aria-hidden="true" />
      <div className="container-x relative flex flex-col gap-10 py-20 md:flex-row md:items-end md:justify-between md:py-28">
        <div className="max-w-2xl">
          <VectorLine className="mb-5" />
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

/**
 * "Thrust vector" motif: a thin line that draws in and ends in a small arrowhead.
 * Used as the hero accent and as section dividers. Animation is CSS-only and is
 * disabled under prefers-reduced-motion.
 */
export function VectorLine({ className = "", long = false }: { className?: string; long?: boolean }) {
  return (
    <span aria-hidden="true" className={"vector-line " + (long ? "vector-line--long " : "") + className}>
      <span className="vector-line__shaft" />
      <span className="vector-line__head" />
    </span>
  );
}

/** Full-width divider with the thrust-vector motif between sections. */
export function VectorDivider() {
  return (
    <div aria-hidden="true" className="container-x">
      <div className="vector-divider">
        <VectorLine long />
      </div>
    </div>
  );
}
