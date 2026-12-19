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
  ratio = "aspect-[16/10]",
  maxHeight = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  focal = "object-center",
  priority = false,
  fetchPriority,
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
  maxHeight?: string;
  sizes?: string;
  focal?: string;
  priority?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  unoptimized?: boolean;
  fade?: boolean;
  stamp?: string;
  band?: BandTone;
  imgClassName?: string;
  className?: string;
}) {
  return (
    <figure className={"min-w-0 " + className}>
      <div
        className={"media-plate relative w-full " + ratio + (maxHeight ? " " + maxHeight : "")}
        data-fade={fade ? "true" : "false"}
      >
        {unoptimized ? (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            unoptimized
            priority={priority}
            fetchPriority={fetchPriority}
            className={"block h-auto w-full " + imgClassName}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            fetchPriority={fetchPriority}
            className={"object-cover transition-transform duration-500 ease-out " + focal + " " + imgClassName}
          />
        )}
        {stamp ? (
          <div className="absolute top-3 left-3 z-10">
            <StatusStamp label={stamp} band={band} onImage />
          </div>
        ) : null}
      </div>
      {caption ? (
        <figcaption className="mt-2 font-mono text-[0.75rem] leading-snug tracking-[0.02em] text-ice text-pretty">
          {fig && subject ? fig + " · " + subject + " · " + caption : caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
