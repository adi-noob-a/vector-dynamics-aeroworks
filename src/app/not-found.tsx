import type { Metadata } from "next";
import { IndexRow } from "@/components/index-row";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

const destinations = [
  { index: "01", title: "Home", body: "Overview of Vector Dynamics Aeroworks and our three platforms.", href: "/" },
  { index: "02", title: "Engines", body: "AS-100 (1,000 N class) and AS-20 (190 N class) prototype programmes.", href: "/engines" },
  { index: "03", title: "Engine control", body: "Engine-specific, configurable and custom ECU development.", href: "/ecu" },
  { index: "04", title: "Contact", body: "Make a B2B technical enquiry with our engineering team.", href: "/contact" },
] as const;

export default function NotFound() {
  return (
    <section className="band-a">
      <div className="container-x section-pad">
        <div className="max-w-[54rem]">
          <Logo size="footer" />
          <p className="eyebrow mt-8 text-blue-bright">Error 404</p>
          <h1 className="type-page-h1 mt-3 text-titanium-light">Off the flight path.</h1>
          <p className="type-lead mt-4 max-w-[52ch] text-titanium">
            The page you are looking for does not exist or has moved. If you were looking for one of our engine
            programmes or engine control units, we are happy to help directly.
          </p>
          <div className="mt-6">
            <ButtonLink href="/contact" className="w-full sm:w-auto">
              Make an Enquiry
            </ButtonLink>
          </div>
        </div>

        <div className="mt-10 border-b border-white/[0.12]">
          {destinations.map((d) => (
            <IndexRow
              key={d.index}
              index={d.index}
              title={d.title}
              body={d.body}
              href={d.href}
              band="A"
              asHeading="h2"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
