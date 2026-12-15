import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { engines } from "@/lib/products";
import { ProductMedia } from "@/components/product-media";
import { Reveal } from "@/components/reveal";
import { Arrow, CtaBand, PageHero, SectionHeading, StatusPill } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Mini jet engines",
  description: "AS-100 (1,000 N class) and AS-20 (190 N class) mini jet engine development programmes for UAVs and aerospace applications, developed in India.",
  path: "/engines",
});

export default function EnginesPage() {
  return (
    <>
      <PageHero
        background="hero"
        eyebrow="Engines"
        title="Mini jet engines for unmanned flight."
        lead="Two development programmes covering different thrust classes. Both are in prototype development. Specifications are published only after they are validated."
      />
      <section className="container-x space-y-6 py-20">
        {engines.map((e, i) => (
          <Reveal key={e.slug} delay={i * 0.05}>
            <Link href={"/engines/" + e.slug} className="group grid overflow-hidden border border-white/[0.08] bg-gradient-to-br from-navy to-midnight transition-colors hover:border-electric/50 lg:grid-cols-2">
              <div className="flex flex-col p-8 md:p-12">
                <StatusPill />
                <h2 className="display mt-8 text-5xl font-semibold md:text-6xl">{e.name}</h2>
                <p className="mt-3 font-mono text-electric-soft">{e.thrustClass} thrust class</p>
                <p className="mt-6 max-w-md text-muted">{e.summary}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-10 text-sm font-medium text-silver">View {e.name} <Arrow /></span>
              </div>
              <div className="flex flex-col justify-center border-t border-white/[0.06] p-6 lg:border-t-0 lg:border-l">
                <ProductMedia engine={e} sizes="(min-width: 1024px) 540px, 100vw" />
              </div>
            </Link>
          </Reveal>
        ))}
      </section>
      <section className="border-t border-white/[0.06] bg-graphite/50">
        <div className="container-x py-20">
          <SectionHeading eyebrow="At a glance" title="Choosing a programme." />
          <div className="mt-10 overflow-x-auto" tabIndex={0} role="region" aria-label="Engine programme comparison table (scrollable)">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <caption className="sr-only">Comparison of engine programmes using published information only</caption>
              <thead>
                <tr className="border-b border-white/15 font-mono text-xs tracking-[0.14em] text-muted uppercase">
                  <th scope="col" className="py-4 pr-6 font-normal">Programme</th>
                  <th scope="col" className="py-4 pr-6 font-normal">Thrust class</th>
                  <th scope="col" className="py-4 pr-6 font-normal">Intended for</th>
                  <th scope="col" className="py-4 font-normal">Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08]">
                <tr><th scope="row" className="py-5 pr-6 font-medium text-silver">AS-100</th><td className="pr-6 font-mono text-2xl text-titanium-light tabular-nums">1,000 N</td><td className="pr-6">Multiple aircraft and propulsion applications</td><td>Prototype development</td></tr>
                <tr><th scope="row" className="py-5 pr-6 font-medium text-silver">AS-20</th><td className="pr-6 font-mono text-2xl text-titanium-light tabular-nums">190 N</td><td className="pr-6">Smaller UAVs</td><td>Prototype development</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
