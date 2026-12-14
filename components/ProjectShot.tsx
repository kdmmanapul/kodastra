import Image from "next/image";
import type { Project } from "@/lib/projects";

/**
 * A project's screenshot, filling its (relatively positioned) parent.
 * - default: the screenshot full-bleed, anchored to the top of the page
 * - device "phone": the project's art as backdrop, the phone screen rising
 *   from the bottom edge
 * Decorative by default (alt=""): pass `alt` where the image carries meaning.
 */
export default function ProjectShot({
  p,
  sizes,
  alt = "",
  preload = false,
}: {
  p: Project;
  sizes: string;
  alt?: string;
  preload?: boolean;
}) {
  if (p.device === "phone") {
    return (
      <div
        className="absolute inset-0 flex items-end justify-center overflow-hidden"
        style={{ background: p.art }}
      >
        <div
          className="relative h-[86%] overflow-hidden rounded-t-[clamp(0.9rem,2.4vw,1.8rem)] border border-b-0 border-black/10 shadow-[0_24px_70px_rgba(0,0,0,0.35)]"
          style={{ aspectRatio: `${p.shot.width} / ${p.shot.height}` }}
        >
          <Image
            src={p.shot}
            alt={alt}
            fill
            sizes={sizes}
            preload={preload}
            className="object-cover object-top"
          />
        </div>
      </div>
    );
  }

  return (
    <Image
      src={p.shot}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      className="object-cover object-top"
    />
  );
}
