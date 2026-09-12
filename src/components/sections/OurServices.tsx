import { HiArrowPath, HiCreditCard, HiGlobeAlt, HiMapPin } from "react-icons/hi2";
import Container from "@/components/ui/Container";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { serviceFeatures, serviceStats } from "@/lib/site-data";

const iconMap = {
  globe: HiGlobeAlt,
  tap: HiMapPin,
  sync: HiArrowPath,
  card: HiCreditCard,
} as const;

export default function OurServices() {
  return (
    <section id="how-it-works" className="bg-cream py-4 sm:py-6">
      <Container>
        <div className="rounded-[2.5rem] bg-brand-950 p-8 sm:p-12 md:p-16">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                  <span className="h-1.5 w-1.5 rounded-sm bg-accent" />
                  Why Enterra
                </span>
                <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-[2.75rem]">
                  Everything you need for Nigeria
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
                  Delivered on arrival at any Nigerian airport or straight to
                  your door. Tap at POS terminals, withdraw at ATMs, pay
                  online — everywhere Verve is accepted.
                </p>
              </div>

              <dl className="flex flex-col divide-y divide-white/10 border-t border-white/10">
                {serviceStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between gap-6 py-4"
                  >
                    <dd className="text-2xl font-semibold text-white sm:text-3xl">
                      {stat.value}
                    </dd>
                    <dt className="text-sm text-white/60">{stat.label}</dt>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col gap-6">
              <ImagePlaceholder
                tone="dark"
                label="Card & wallet preview"
                className="aspect-16/10 w-full rounded-3xl"
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {serviceFeatures.map((feature) => {
                  const Icon = iconMap[feature.icon];
                  return (
                    <div
                      key={feature.title}
                      className="rounded-2xl border border-white/10 bg-white/5 p-5"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 text-white">
                        <Icon size={18} />
                      </span>
                      <h3 className="mt-4 text-sm font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
