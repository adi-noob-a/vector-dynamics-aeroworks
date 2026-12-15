import Image from "next/image";
import Link from "next/link";
import { Caption, ProtoChip } from "./product-media";
import { Arrow, VectorLine } from "./ui";
import { mediaCaptions, type Engine } from "@/lib/products";

/** Full-bleed product moment: large mono thrust class over the product visual. */
export function ProductMoment({ engine, link = true }: { engine: Engine; link?: boolean }) {
  const cap = mediaCaptions[engine.media.kind];
  return (
    <section aria-label={engine.name + " thrust class"} className="relative isolate overflow-hidden border-y border-white/[0.08] bg-midnight">
      <div className="absolute inset-x-0 top-0 -z-10 h-[16rem] md:inset-y-0 md:left-[38%] md:h-auto">
        <Image src={engine.media.src} alt={engine.media.alt} fill sizes="(min-width: 768px) 62vw, 100vw" className="object-cover object-center" />
        <div
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,11,22,0)_55%,rgba(5,11,22,1)_100%)] md:bg-[linear-gradient(to_right,rgba(5,11,22,1)_0%,rgba(5,11,22,0)_35%)]"
          aria-hidden="true"
        />
      </div>
      <div className="container-x flex flex-col pt-[15rem] pb-12 md:min-h-[36rem] md:justify-center md:py-20">
        <VectorLine className="mb-5" />
        <p className="eyebrow">{engine.name} · thrust class</p>
        <p className="mt-4 font-mono text-[3.75rem] leading-none font-medium tracking-[-0.05em] text-titanium-light tabular-nums md:text-[7rem]">
          {engine.thrustClass}
        </p>
        <p className="mt-6 max-w-md text-titanium">{engine.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <ProtoChip />
          {link ? (
            <Link href={"/engines/" + engine.slug} className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-titanium-light">
              View {engine.name} <Arrow />
            </Link>
          ) : null}
        </div>
        <Caption className="mt-6">{cap.note}</Caption>
      </div>
    </section>
  );
}
