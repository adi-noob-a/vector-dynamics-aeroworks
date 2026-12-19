import { siteImages } from "@/lib/products";
import { ButtonLink } from "./ui";
import { StatusStamp } from "./status-stamp";

export function HeroCopy() {
  return (
    <div className="relative">
      {/* Main hero content — visible immediately in SSR HTML (opacity: 1) for fast LCP */}
      <div className="container-x pt-10 pb-12 sm:pt-14 sm:pb-14 lg:pt-20 lg:pb-16">
        <div className="max-w-[50rem]">
          <p className="eyebrow md:text-xs text-ice">
            Indian aerospace propulsion · Ranchi, India
          </p>

          <h1 className="type-hero mt-4 max-w-[15ch] text-titanium-light">
            Powering India&rsquo;s Next Generation of Unmanned Flight.
          </h1>

          <p className="type-lead mt-4 max-w-[46ch] text-titanium">
            Developing indigenous propulsion technologies and engine control systems for the future of aerospace.
          </p>

          <div className="mt-5">
            <StatusStamp label="Prototype · In development" band="A" />
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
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
