import { getImageProps } from "next/image";
import { siteImages } from "@/lib/products";

/**
 * Full-bleed hero background with responsive sources: the 1280px variant on
 * small screens, the 1920px file otherwise. This is the only prioritised image (LCP).
 */
export function HeroBackground() {
  const common = { alt: siteImages.heroBg.alt, fill: true, sizes: "100vw", priority: true } as const;
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: siteImages.heroBg.src });
  const {
    props: { srcSet: mobileSrcSet, ...rest },
  } = getImageProps({ ...common, src: siteImages.heroBg.srcMobile });

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-midnight">
      <picture>
        <source media="(max-width: 767px)" srcSet={mobileSrcSet} sizes="100vw" />
        <source media="(min-width: 768px)" srcSet={desktopSrcSet} sizes="100vw" />
        <img
          {...rest}
          alt={siteImages.heroBg.alt}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[78%_40%] md:object-right"
        />
      </picture>
      {/* Left-to-right midnight scrim keeps the headline legible */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(5,11,22,0.95)_0%,rgba(5,11,22,0.8)_50%,rgba(5,11,22,0.2)_100%)] max-md:bg-[linear-gradient(to_bottom,rgba(5,11,22,0.55)_0%,rgba(5,11,22,0.72)_45%,rgba(5,11,22,0.9)_100%)]"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-midnight to-transparent" aria-hidden="true" />
      <div
        className="absolute inset-0 grid-bg opacity-60 [mask-image:linear-gradient(to_right,black,transparent_60%)]"
        aria-hidden="true"
      />
    </div>
  );
}
