import type { Feature } from "@/lib/features-data";

export default function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-brand-950/8 bg-white p-6">
      <h3 className="font-semibold text-brand-950">{feature.title}</h3>
      <p className="text-sm leading-relaxed text-gray-600">{feature.description}</p>
    </div>
  );
}
