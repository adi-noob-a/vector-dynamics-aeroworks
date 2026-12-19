import Image from "next/image";
import { siteImages } from "@/lib/products";

export function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-midnight" aria-hidden="true">
      {/* Desktop backdrop */}
      <Image
        src={siteImages.heroBg.src}
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="hidden object-cover object-[72%_center] md:block"
      />
      {/* Mobile backdrop */}
      <Image
        src={siteImages.heroBg.srcMobile}
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="block object-cover object-[78%_center] md:hidden"
      />
      {/* Directional scrims tuned for clean left negative space and >= 7:1 headline contrast */}
      <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(5,11,22,0.86)_0%,rgba(5,11,22,0.56)_46%,rgba(5,11,22,0.12)_100%)] md:block" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,11,22,0.38)_0%,rgba(5,11,22,0.72)_50%,rgba(5,11,22,0.94)_100%)] md:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(to_top,rgba(5,11,22,0.95),transparent)]" />
    </div>
  );
}
