import Link from "next/link";
import { founders, generalEnquiryEmail, type Founder } from "@/lib/founders";
import { MonogramAkj } from "./monogram-akj";
import { Arrow, ButtonLink } from "./ui";

const linkLightCls =
  "text-ink underline decoration-[rgba(10,18,34,0.35)] underline-offset-4 transition-colors hover:text-blue-deep hover:decoration-blue-deep";

export function FoundersPreview() {
  const single = founders.length === 1;
  const visible = founders.slice(0, 2);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
      {/* Rail */}
      <div className="lg:col-span-3">
        <p className="dossier-label text-ink-secondary">Leadership</p>
        <h2 className="type-h2 mt-3 text-ink">Founders</h2>
      </div>

      {/* Content */}
      <div className="lg:col-span-9">
        {single ? (
          <FounderPreviewSingle founder={visible[0]} />
        ) : (
          <div className="grid gap-10 md:grid-cols-2">
            {visible.map((f) => (
              <div key={f.id} className="border-t border-[rgba(10,18,34,0.14)] pt-6">
                <div className="max-w-[240px]">
                  <MonogramAkj
                    monogram={f.monogram}
                    index={f.index}
                    name={f.name}
                    role={f.role}
                    location={f.location.replaceAll(", ", " · ")}
                    tone="light"
                  />
                </div>
                <div className="mt-6">
                  <p className="dossier-label text-ink-secondary">
                    <span className="text-blue-deep">{f.index}</span> · {f.role}
                  </p>
                  <h3 className="type-founder mt-2 text-ink">{f.name}</h3>
                  <p className="mt-2 text-base text-ink-secondary">{f.organisation}</p>
                  <p className="mt-4 text-base leading-relaxed text-ink">{f.focus}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FounderPreviewSingle({ founder }: { founder: Founder }) {
  return (
    <div className="grid gap-8 md:grid-cols-12 md:items-start">
      <div className="md:col-span-5 lg:col-span-5">
        <div className="max-w-[280px] lg:max-w-[320px]">
          <MonogramAkj
            monogram={founder.monogram}
            index={founder.index}
            name={founder.name}
            role={founder.role}
            location={founder.location.replaceAll(", ", " · ")}
            tone="light"
          />
          <p className="mt-3 font-mono text-[0.8125rem] text-ink-secondary">
            FIG. F-{founder.index} · Founder monogram
          </p>
        </div>
      </div>

      <div className="md:col-span-7 lg:col-span-7">
        <div className="flex items-center justify-between border-b border-[rgba(10,18,34,0.14)] pb-3">
          <span className="mono-index text-blue-deep">{founder.index}</span>
          <span className="dossier-label text-ink-secondary">{founder.role}</span>
        </div>

        <h3 className="type-founder mt-5 text-ink">{founder.name}</h3>
        <p className="type-lead mt-2 text-ink">
          {founder.role}, {founder.organisation}
        </p>

        <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="dossier-label text-ink-secondary">Location</span>
          <span className="text-base text-ink">{founder.location}</span>
        </p>

        <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink">
          {founder.focus}
        </p>

        {/* Contact links */}
        <div className="mt-6 flex flex-col border-t border-[rgba(10,18,34,0.14)] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:pt-4">
          <a
            href={"mailto:" + founder.email}
            className={
              "flex min-h-12 items-center border-b border-[rgba(10,18,34,0.14)] font-mono text-[0.875rem] sm:min-h-11 sm:border-b-0 " +
              linkLightCls
            }
          >
            {founder.email}
          </a>
          <a
            href={founder.phoneHref}
            className={
              "flex min-h-12 items-center border-b border-[rgba(10,18,34,0.14)] font-mono text-[0.875rem] sm:min-h-11 sm:border-b-0 " +
              linkLightCls
            }
          >
            {founder.phoneDisplay}
          </a>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
          <Link
            href="/about#founders"
            className={"group inline-flex min-h-11 items-center gap-2 text-base font-medium " + linkLightCls}
          >
            <span>Meet the founders</span>
            <Arrow />
          </Link>
          <ButtonLink href="/contact" variant="secondary-light" className="w-full sm:w-auto">
            Make an enquiry
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

export function FoundersSpread() {
  const single = founders.length === 1;

  return (
    <div>
      <div className="max-w-[56ch]">
        <h2 className="type-h2 text-ink">Founders</h2>
        <p className="type-lead mt-4 text-ink-secondary">
          The people leading Vector Dynamics Aeroworks Private Limited.
        </p>
      </div>

      {single ? (
        <FounderSpreadSingle founder={founders[0]} />
      ) : (
        <div className="mt-12 grid gap-12 border-t border-[rgba(10,18,34,0.14)] pt-10 md:grid-cols-2">
          {founders.map((f) => (
            <article key={f.id}>
              <div className="max-w-[360px]">
                <MonogramAkj
                  monogram={f.monogram}
                  index={f.index}
                  name={f.name}
                  role={f.role}
                  location={f.location.replaceAll(", ", " · ")}
                  tone="light"
                />
                <p className="mt-3 font-mono text-[0.8125rem] text-ink-secondary">
                  FIG. F-{f.index} · Founder monogram
                </p>
              </div>
              <div className="mt-6">
                <div className="flex items-center justify-between border-b border-[rgba(10,18,34,0.14)] pb-3">
                  <span className="mono-index text-blue-deep">{f.index}</span>
                  <span className="dossier-label text-ink-secondary">{f.role}</span>
                </div>
                <h3 className="type-founder mt-5 text-ink">{f.name}</h3>
                <p className="type-lead mt-2 text-ink">
                  {f.role}, {f.organisation}
                </p>
                <p className="mt-5 text-base leading-relaxed text-ink">{f.focus}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function FounderSpreadSingle({ founder }: { founder: Founder }) {
  const details = [
    { key: "Role", value: founder.role, href: null as string | null, mono: false },
    { key: "Organisation", value: founder.organisation, href: null as string | null, mono: false },
    { key: "Location", value: founder.location, href: null as string | null, mono: false },
    { key: "Direct email", value: founder.email, href: "mailto:" + founder.email, mono: true },
    { key: "Phone", value: founder.phoneDisplay, href: founder.phoneHref, mono: true },
    {
      key: "General enquiries",
      value: generalEnquiryEmail,
      href: "mailto:" + generalEnquiryEmail,
      mono: true,
    },
  ];

  return (
    <article className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
      {/* Cols 1-5: Monogram plate */}
      <div className="lg:col-span-5">
        <div className="max-w-[350px] lg:max-w-[400px]">
          <MonogramAkj
            monogram={founder.monogram}
            index={founder.index}
            name={founder.name}
            role={founder.role}
            location={founder.location.replaceAll(", ", " · ")}
            tone="light"
          />
          <p className="mt-3 font-mono text-[0.8125rem] text-ink-secondary">
            FIG. F-{founder.index} · Founder monogram
          </p>
        </div>
      </div>

      {/* Cols 6-12: Dossier entry */}
      <div className="lg:col-span-7">
        <div className="flex items-center justify-between border-b border-[rgba(10,18,34,0.14)] pb-3">
          <span className="mono-index text-blue-deep">{founder.index}</span>
          <span className="dossier-label text-ink-secondary">{founder.role}</span>
        </div>

        <h3 className="type-founder mt-6 text-ink">{founder.name}</h3>
        <p className="type-lead mt-2 text-ink">
          {founder.role}, {founder.organisation}
        </p>

        <div className="mt-6 border-t border-[rgba(10,18,34,0.14)] pt-6">
          <p className="dossier-label text-ink-secondary">Focus</p>
          <p className="mt-3 max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink">
            {founder.focus}
          </p>
        </div>

        <dl className="mt-6 divide-y divide-[rgba(10,18,34,0.14)] border-y border-[rgba(10,18,34,0.14)]">
          {details.map((row) => (
            <div key={row.key} className="grid gap-1 py-3.5 sm:grid-cols-[160px_1fr] sm:items-baseline sm:gap-4">
              <dt className="dossier-label text-ink-secondary">{row.key}</dt>
              <dd className={"text-base text-ink " + (row.mono ? "font-mono text-[0.9375rem]" : "")}>
                {row.href ? (
                  <a href={row.href} className={"inline-flex min-h-11 items-center sm:min-h-8 " + linkLightCls}>
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <ButtonLink href={"mailto:" + founder.email} external className="w-full sm:w-auto">
            Email Aditya
          </ButtonLink>
          <ButtonLink
            href={founder.phoneHref}
            external
            variant="secondary-light"
            className="w-full sm:w-auto"
          >
            Call {founder.phoneDisplay}
          </ButtonLink>
          <Link
            href="/contact"
            className={
              "group inline-flex min-h-11 items-center gap-2 px-1 text-base font-medium sm:ml-2 " +
              linkLightCls
            }
          >
            <span>Make a B2B enquiry</span>
            <Arrow />
          </Link>
        </div>
      </div>
    </article>
  );
}
