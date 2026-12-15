import Link from "next/link";
import { ProductMedia } from "./product-media";
import { ProductMoment } from "./product-moment";
import { DevelopmentStatus } from "./development-status";
import { Reveal } from "./reveal";
import { Arrow, ButtonLink, CtaBand, Placeholder, SectionHeading, StatusPill } from "./ui";
import { engines, type Engine } from "@/lib/products";

export function EnginePage({ engine }: { engine: Engine }) {
  const other = engines.find((e) => e.slug !== engine.slug)!;
  const info: { k: string; v: React.ReactNode }[] = [
    { k: "Programme", v: "Mini jet engine development programme" },
    { k: "Thrust class", v: <span className="font-mono text-silver">{engine.thrustClass}</span> },
    { k: "Development stage", v: "Prototype development" },
    { k: "Detailed specifications", v: <Placeholder>To be published after validation testing</Placeholder> },
    { k: "Dimensions and mass", v: <Placeholder>Not yet published</Placeholder> },
    { k: "Fuel and consumption data", v: <Placeholder>Not yet published</Placeholder> },
    { k: "Certification", v: <Placeholder>None claimed at this stage</Placeholder> },
  ];

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 grid-bg opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <div className="absolute -top-40 right-0 h-[34rem] w-[34rem] rounded-full bg-electric/10 blur-[120px]" aria-hidden="true" />
        <div className="container-x relative grid gap-12 pt-16 pb-20 md:pt-24 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted">
              <Link href="/engines" className="hover:text-silver">Engines</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span aria-current="page" className="text-titanium">{engine.name}</span>
            </nav>
            <h1 className="display mt-8 text-6xl font-semibold md:text-8xl">{engine.name}</h1>
            <p className="mt-5 font-mono text-4xl font-medium tracking-[-0.03em] text-titanium-light tabular-nums md:text-5xl">{engine.thrustClass}</p>
            <p className="mt-2 font-mono text-[0.8125rem] tracking-[0.12em] text-ice uppercase">Thrust class · mini jet engine</p>
            <div className="mt-6"><StatusPill /></div>
            <p className="display mt-8 text-2xl leading-snug font-normal">{engine.headline}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href={"/contact?product=" + engine.slug}>Enquire about {engine.name}</ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ProductMedia engine={engine} />
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-24 lg:grid-cols-12">
        <Reveal className="lg:col-span-4"><p className="eyebrow">Introduction</p></Reveal>
        <Reveal className="space-y-6 text-lg leading-relaxed text-titanium lg:col-span-8">
          {engine.intro.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
      </section>

      <ProductMoment engine={engine} link={false} />

      <section className="bg-navy/50">
        <div className="container-x py-24">
          <Reveal><SectionHeading eyebrow="Intended applications" title={"Where " + engine.name + " is aimed."} lead="Suitability for any specific platform is assessed case by case with the integrator." /></Reveal>
          <div className={"mt-14 grid gap-px border border-white/[0.08] bg-white/[0.08] " + (engine.applications.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3")}>
            {engine.applications.map((a, i) => (
              <div key={a.title} className="bg-midnight p-8">
                <span className="font-mono text-xs text-electric-soft">{"0" + (i + 1)}</span>
                <h3 className="display mt-5 text-xl font-medium">{a.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-24 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">Available technical information</p>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            We only list information we can stand behind today. Further data will be added here as it is measured and validated.
          </p>
        </Reveal>
        <Reveal className="lg:col-span-8">
          <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {info.map((row) => (
              <div key={row.k} className="grid gap-2 py-5 sm:grid-cols-[14rem_1fr]">
                <dt className="text-sm text-muted">{row.k}</dt>
                <dd className="text-titanium">{row.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="border-t border-white/[0.06] bg-graphite/50">
        <div className="container-x py-24">
          <Reveal><SectionHeading eyebrow="Development status" title="Where the programme stands today." /></Reveal>
          <div className="mt-12"><DevelopmentStatus name={engine.name} /></div>
        </div>
      </section>

      <section className="container-x grid gap-6 py-20 md:grid-cols-2">
        <Link href={"/engines/" + other.slug} className="group border border-white/[0.08] p-8 transition-colors hover:border-electric/50">
          <p className="eyebrow">Other engine programme</p>
          <p className="display mt-4 text-3xl font-semibold">{other.name}</p>
          <p className="mt-2 text-sm text-muted">{other.thrustClass} thrust class</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm text-silver">View programme <Arrow /></span>
        </Link>
        <Link href="/ecu" className="group border border-white/[0.08] p-8 transition-colors hover:border-electric/50">
          <p className="eyebrow">Engine control</p>
          <p className="display mt-4 text-3xl font-semibold">Engine control units</p>
          <p className="mt-2 text-sm text-muted">Engine-specific, configurable and custom ECUs</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm text-silver">Explore ECUs <Arrow /></span>
        </Link>
      </section>

      <CtaBand
        title={"Enquire about " + engine.name + "."}
        body={"Tell us about your platform and requirement. We will share what we can about the " + engine.name + " programme at its current stage."}
        href={"/contact?product=" + engine.slug}
        label={"Enquire about " + engine.name}
      />
    </>
  );
}
