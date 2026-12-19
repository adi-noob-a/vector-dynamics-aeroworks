import Image from "next/image";
import Link from "next/link";
import { founders, type Founder } from "@/lib/founders";
import { Arrow } from "./ui";

function PortraitFrame({ founder }: { founder: Founder }) {
  if (founder.portrait) {
    return (
      <div className="relative aspect-[4/5] w-full max-w-[180px] overflow-hidden rounded-sm border border-white/10 bg-surface md:max-w-[210px]">
        <Image
          src={founder.portrait}
          alt={founder.name + ", " + founder.role + " of " + founder.organisation}
          fill
          sizes="(min-width: 768px) 210px, 180px"
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={founder.name + " portrait placeholder"}
      className="flex aspect-[4/5] w-full max-w-[170px] flex-col items-center justify-center rounded-sm border border-white/10 bg-surface md:max-w-[210px]"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="h-14 w-14 text-white/[0.16]"
      >
        <circle cx="32" cy="23" r="10" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M14 54c1.8-9.5 8.8-15 18-15s16.2 5.5 18 15"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-ice">
      <rect x="1.75" y="3.25" width="12.5" height="9.5" rx="1.25" stroke="currentColor" strokeWidth="1.25" />
      <path d="M2.5 4.25L8 8.5l5.5-4.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-ice">
      <path
        d="M3.5 2.5h2.6l1.1 3-1.5 1.1a9.2 9.2 0 0 0 3.7 3.7l1.1-1.5 3 1.1v2.6a1.25 1.25 0 0 1-1.35 1.25C6.8 13.35 2.65 9.2 2.25 3.85A1.25 1.25 0 0 1 3.5 2.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FoundersSpread() {
  const single = founders.length === 1;

  return (
    <div>
      <div className="max-w-[46rem]">
        <h2 className="type-h2 text-titanium-light">Founders</h2>
        <p className="mt-1.5 text-[0.9375rem] text-titanium">
          The people leading Vector Dynamics Aeroworks Private Limited.
        </p>
      </div>

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {founders.map((founder) => (
          <article
            key={founder.id}
            className={
              "rounded-sm border border-white/10 bg-graphite-card p-5 md:p-6 " +
              (single ? "md:col-span-2" : "")
            }
          >
            <div
              className={
                single
                  ? "grid gap-5 md:grid-cols-[210px_1fr] md:items-center md:gap-7"
                  : "flex flex-col gap-5"
              }
            >
              <PortraitFrame founder={founder} />

              <div className="flex flex-col">
                <h3 className="type-founder text-titanium-light">{founder.name}</h3>
                <p className="mt-1 text-[0.9375rem] font-medium text-titanium">
                  {founder.role}, {founder.organisation}
                </p>
                <p className="mt-1 font-mono text-[0.75rem] tracking-[0.12em] text-ice uppercase">
                  {founder.location}
                </p>

                <p className="mt-3.5 max-w-[58ch] text-[0.9375rem] leading-relaxed text-titanium">
                  {founder.focus}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={"mailto:" + founder.email}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 font-mono text-[0.8125rem] text-titanium-light transition-colors hover:border-white/40 hover:bg-white/[0.08]"
                  >
                    <MailIcon />
                    <span>{founder.email}</span>
                  </a>
                  <a
                    href={founder.phoneHref}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 font-mono text-[0.8125rem] text-titanium-light transition-colors hover:border-white/40 hover:bg-white/[0.08]"
                  >
                    <PhoneIcon />
                    <span>{founder.phoneDisplay}</span>
                  </a>
                  <Link
                    href="/contact"
                    className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border border-blue/40 bg-blue-deep/20 px-4 text-[0.875rem] font-medium text-titanium-light transition-colors hover:border-blue-bright hover:bg-blue-deep/35"
                  >
                    <span>Make an Enquiry</span>
                    <Arrow />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/** Kept as an unused export for backwards compatibility; not rendered on Home. */
export function FoundersPreview() {
  return <FoundersSpread />;
}
