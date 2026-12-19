"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Logo } from "@/components/logo";
import { company } from "@/lib/site";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary caught:", error);
  }, [error]);

  return (
    <section className="band-a">
      <div className="container-x section-pad">
        <div className="max-w-[48rem] rounded-sm border border-white/[0.12] bg-graphite-card p-6 sm:p-8">
          <Logo size="footer" />
          <p className="eyebrow mt-6 text-blue-bright">System Notice</p>
          <h1 className="type-page-h1 mt-3 text-titanium-light">Something went wrong.</h1>
          <p className="type-lead mt-4 max-w-[52ch] text-titanium">
            An unexpected error interrupted this page. You can try loading it again, return to the home page, or reach
            our engineering team directly.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex min-h-11 items-center justify-center rounded-xs border border-blue-deep bg-blue-deep px-5 py-2.5 text-[0.9375rem] font-medium text-white transition-colors hover:border-blue hover:bg-blue"
            >
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center rounded-xs border border-white/25 bg-transparent px-5 py-2.5 text-[0.9375rem] font-medium text-titanium-light transition-colors hover:border-white/50 hover:bg-white/[0.06]"
            >
              Return Home
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-xs border border-white/25 bg-transparent px-5 py-2.5 text-[0.9375rem] font-medium text-titanium-light transition-colors hover:border-white/50 hover:bg-white/[0.06]"
            >
              Make an Enquiry
            </Link>
          </div>

          <p className="mt-6 border-t border-white/[0.08] pt-4 text-[0.875rem] text-ice">
            Direct technical contact:{" "}
            <a
              href={"mailto:" + company.email}
              className="text-titanium-light underline decoration-white/30 underline-offset-4 hover:text-blue-bright"
            >
              {company.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
