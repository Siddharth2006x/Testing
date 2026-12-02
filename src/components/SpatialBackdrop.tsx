import Image from "next/image";

import { assetPath } from "@/lib/asset-path";

interface SpatialBackdropProps {
  src: string;
  alt?: string;
}

export function SpatialBackdrop({ src, alt = "" }: SpatialBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-obsidian"
    >
      <Image
        src={assetPath(src)}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="spatial-backdrop-image object-cover object-center brightness-[0.68] contrast-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/65 via-obsidian/30 to-obsidian/78" />
      <div className="absolute -left-24 top-1/4 h-[32rem] w-[32rem] rounded-full bg-bronze/12 blur-[150px]" />
      <div className="absolute -right-24 bottom-1/4 h-[28rem] w-[28rem] rounded-full bg-ivory/8 blur-[140px]" />
    </div>
  );
}
