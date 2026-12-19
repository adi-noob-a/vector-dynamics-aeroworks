import { company } from "@/lib/site";
import type { BandTone } from "./status-stamp";
import { ButtonLink } from "./ui";

export const engagementSteps = [
  {
    index: "01",
    title: "Technical Requirement Submission",
    body: "Share your platform or application, the thrust class or ECU scope you are considering, and your integration timeline through the enquiry form.",
    meta: "Via enquiry form",
  },
  {
    index: "02",
    title: "Engineering Scoping & Prototype Briefing",
    body: "Our team reviews your requirement and discusses the relevant programme, its current prototype stage and the scope of a technical exchange.",
    meta: "Direct with the VDA team",
  },
  {
    index: "03",
    title: "Evaluation & Integration Alignment",
    body: "Agree next steps, any documentation that can be shared at the current stage, and how prototype evaluation and integration could proceed.",
    meta: "Next steps",
  },
] as const;

export function EngagementPath({
  band = "A",
  compact = false,
  ctaHref = "/contact",
  ctaLabel = "Make an enquiry",
  showCta = true,
}: {
  band?: BandTone;
  compact?: boolean;
  ctaHref?: string;
  ctaLabel?: string;
  showCta?: boolean;
}) {
  const accentBg = band === "A" ? "bg-blue" : "bg-blue-bright";
  const accentText = band === "A" ? "text-blue" : "text-blue-bright";

  return (
    <div>
      <ol className={"grid gap-8 lg:grid-cols-3 lg:gap-6 " + (compact ? "lg:gap-5" : "")}>
        {engagementSteps.map((step, i) => (
          <li
            key={step.index}
            className="relative flex flex-col border-t border-white/[0.14] pt-6"
          >
            {/* 48px accent segment on top hairline */}
            <span
              className={"absolute -top-px left-0 h-px w-12 " + accentBg}
              aria-hidden="true"
            />

            {/* Decorative arrow between columns on desktop */}
            {i < engagementSteps.length - 1 ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 right-0 hidden font-mono text-xs text-ice lg:inline"
              >
                →
              </span>
            ) : null}

            <div className="flex items-start gap-4 lg:block">
              <span className={"mono-index shrink-0 pt-1 lg:pt-0 " + accentText}>
                {step.index}
              </span>
              <div className="flex-1 lg:mt-5">
                <h3 className={compact ? "text-lg font-medium text-titanium-light" : "type-h3 text-titanium-light"}>
                  {step.title}
                </h3>
                <p
                  className={
                    "mt-3 leading-relaxed text-titanium " +
                    (compact ? "text-sm" : "text-[0.9375rem]")
                  }
                >
                  {step.body}
                </p>
                <p className="mt-5 font-mono text-[0.6875rem] tracking-[0.14em] text-ice uppercase">
                  {step.meta}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {showCta ? (
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <ButtonLink href={ctaHref} className="w-full sm:w-auto">
            {ctaLabel}
          </ButtonLink>
          <p className="font-mono text-[0.8125rem] text-ice">
            Prefer email?{" "}
            <a
              href={"mailto:" + company.email}
              className="inline-flex min-h-11 items-center text-titanium-light underline decoration-white/30 underline-offset-4 transition-colors hover:text-blue-bright"
            >
              {company.email}
            </a>
          </p>
        </div>
      ) : null}
    </div>
  );
}
