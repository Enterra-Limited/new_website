import { FaApple, FaGooglePlay } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

const stats = [
  { value: "40M+", label: "Merchants accepted" },
  { value: "3", label: "Currencies to fund with" },
  { value: "₦0", label: "Recurring fees" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950">
      <ImagePlaceholder
        tone="dark"
        label="Hero photo — contactless payment"
        className="absolute inset-0"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/80 to-brand-950/40" />

      <Container className="relative flex min-h-[90vh] flex-col justify-end gap-12 pb-16 pt-40 sm:pb-20">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur">
            Built for travellers &amp; the diaspora
          </span>
          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
            Spend like a local, the moment you land in Nigeria.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            Fund your Enterra card in USD, GBP or EUR and spend naira anywhere
            Verve is accepted — at 40 million+ merchants, ATMs and online
            stores across Nigeria.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href="#get-app" variant="primary">
              Get Your Enterra Card
            </Button>
            <Button
              href="#get-app"
              variant="ghost"
              icon={
                <span className="flex items-center -space-x-1">
                  <FaApple size={16} />
                  <FaGooglePlay size={13} />
                </span>
              }
            >
              Get Enterra App
            </Button>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dt className="order-2 text-sm text-white/60">{stat.label}</dt>
              <dd className="order-1 text-2xl font-semibold text-white sm:text-3xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
