import {
  HiBanknotes,
  HiBellAlert,
  HiMapPin,
  HiPhone,
  HiShieldCheck,
  HiWallet,
} from "react-icons/hi2";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { features } from "@/lib/site-data";

const iconMap = {
  wallet: HiWallet,
  shield: HiShieldCheck,
  bell: HiBellAlert,
  support: HiPhone,
  location: HiMapPin,
  currency: HiBanknotes,
} as const;

export default function Features() {
  return (
    <section id="features" className="bg-white py-20 sm:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Features"
          title="Built for how you actually spend"
          subtitle="Everything you need to fund, protect and use your card, all from one simple app."
          align="center"
          className="mx-auto items-center text-center"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = iconMap[feature.icon];
            return (
              <div
                key={feature.title}
                className="flex flex-col gap-4 rounded-2xl border border-black/5 bg-cream p-6 shadow-sm shadow-black/[0.02] transition hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent-dark">
                  <Icon size={20} />
                </span>
                <h3 className="text-base font-semibold text-brand-950">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
