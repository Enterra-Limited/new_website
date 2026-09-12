import Image from "next/image";
import type { Feature } from "@/lib/features-data";

export default function FeatureImage({ feature }: { feature: Feature }) {
  return (
    <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
      <Image
        src={feature.image}
        alt={feature.imageAlt}
        fill
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}
