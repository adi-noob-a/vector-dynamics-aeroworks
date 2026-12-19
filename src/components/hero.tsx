import { siteImages } from "@/lib/products";
import { ButtonLink } from "./ui";
import { StatusStamp } from "./status-stamp";

export function HeroCopy() {
  return (
    <div className="relative">
      {/* Main hero content — visible immediately in SSR HTML (opacity: 1) for fast LCP */}
      <div className="container-x pt-7 pb-10 sm:pt-12 sm:pb-12 lg:pt-16 lg:pb-14">
        <div className="max-w-[50rem]">
          <p className="eyebrow md:text-xs text-ice">
            Indian aerospace propulsion · Ranchi, India
          </p>

          <h1 className="type-hero mt-3.5 max-w-[15ch] text-titanium-light sm:mt-4">
            Powering India&rsquo;s Next Generation of Unmanned Flight.
          </h1>

          <p className="type-lead mt-3.5 max-w-[46ch] text-titanium sm:mt-4">
            Developing indigenous propulsion technologies and engine control systems for the future of aerospace.
          </p>

          <p className="mt-2.5 max-w-[46ch] text-[0.9375rem] font-medium leading-snug text-titanium-light sm:mt-3 sm:text-[1.0625rem]">
            We develop mini jet engines and engine control units for unmanned aircraft.
          </p>

          <div className="mt-4 sm:mt-5">
            <StatusStamp label="Prototype · In development" band="A" />
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:gap-4">
            <ButtonLink href="/engines" className="w-full sm:w-auto">
              Explore Engines
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" className="w-full sm:w-auto">
              Make an Enquiry
            </ButtonLink>
          </div>
        </div>
      </div>

      <p className="pointer-events-none absolute right-[clamp(1.25rem,4vw,4rem)] bottom-2.5 font-mono text-[0.75rem] tracking-[0.04em] text-ice">
        {siteImages.heroBg.caption}
      </p>
    </div>
  );
}
