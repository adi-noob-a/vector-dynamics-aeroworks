import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden="true" />
      <div className="container-x relative flex min-h-[70vh] flex-col items-start justify-center py-24">
        <Logo size="brand" className="mb-12" />
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-6 text-5xl font-medium md:text-7xl">Off the flight path.</h1>
        <p className="mt-6 max-w-lg text-lg text-muted">The page you are looking for does not exist or has moved.</p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="ghost">Contact us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
