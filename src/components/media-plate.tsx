import Image from "next/image";
import { StatusStamp, type BandTone } from "./status-stamp";

export function MediaPlate({
  src,
  alt,
  width,
  height,
  fig,
  subject,
  caption,
  ratio = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 58vw, 100vw",
  focal = "object-center",
  priority = false,
  unoptimized = false,
  fade = true,
  stamp,
  band = "A",
  imgClassName = "",
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  fig?: string;
  subject?: string;
  caption?: string;
  ratio?: string;
  sizes?: string;
  focal?: string;
  priority?: boolean;
  unoptimized?: boolean;
  fade?: boolean;
  stamp?: string;
  band?: BandTone;
  imgClassName?: string;
  className?: string;
}) {
  const isLight = band === "L";
  const captionCls = isLight ? "text-ink-secondary" : "text-ice";

  return (
    <figure className={className}>
      <div
        className={"media-plate relative w-full " + ratio}
        data-fade={fade && !isLight ? "true" : "false"}
      >
        <span className="reg-mark top-3 left-3" aria-hidden="true" />
        <span className="reg-mark top-3 right-3" aria-hidden="true" />
        <span className="reg-mark bottom-3 left-3" aria-hidden="true" />
        <span className="reg-mark right-3 bottom-3" aria-hidden="true" />
        {unoptimized ? (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            unoptimized
            priority={priority}
            className={"block h-auto w-full " + imgClassName}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={"object-cover transition-transform duration-500 ease-out " + focal + " " + imgClassName}
          />
        )}
        {stamp ? (
          <div className="absolute top-4 left-4 z-10">
            <StatusStamp label={stamp} band={band} onImage />
          </div>
        ) : null}
      </div>
      {caption || fig ? (
        <figcaption className={"mt-3 font-mono text-[0.8125rem] leading-relaxed tracking-[0.02em] " + captionCls}>
          {fig ? <span className="uppercase">{fig}</span> : null}
          {fig && subject ? " · " : null}
          {subject ? <span className="uppercase">{subject}</span> : null}
          {(fig || subject) && caption ? " · " : null}
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
