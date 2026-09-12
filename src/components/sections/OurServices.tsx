import Image from "next/image";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import Container from "@/components/ui/Container";

type Service = {
  index: string;
  title: string;
  badge?: string;
  description: string;
  image: string;
  imageAlt: string;
  cta?: { label: string; href: string };
};

const services: Service[] = [
  {
    index: "01",
    title: "Naira Card & App",
    description:
      "Fund your Enterra account in your preferred currency and spend seamlessly in Naira across Nigeria. From everyday purchases to dining, transport, and more, manage it all from one simple app.",
    image: "/scan-card.png",
    imageAlt: "Man tapping a card to pay using his phone",
    cta: { label: "Get Enterra App", href: "#get-app" },
  },
  {
    index: "02",
    title: "Enterra eSIM",
    badge: "Coming Soon",
    description:
      "Get instant mobile data and calling without the hassle of finding a local SIM. Enterra eSIM will keep you connected wherever your Nigerian adventure takes you.",
    image: "/esim.png",
    imageAlt: "Woman in a robe checking her phone at home",
  },
];

const STICKY_OFFSET = 40;
const STICKY_STEP = 24;
const SLOT_HEIGHT = "min-h-[45vh]"; // extra scroll room a card stays pinned for before being covered

export default function Services() {
  return (
    <section className="bg-cream-100 py-20 sm:py-28">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">
            <span className="h-1.5 w-1.5 rounded-sm bg-current" />
            Our services
          </span>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-brand-950 sm:text-4xl md:text-5xl">
            Everything you need
            <br />
            for Nigeria, in one place
          </h2>
          <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
            From seamless payments to reliable connectivity, Enterra is building the tools you need
            to arrive, connect, and move around Nigeria with ease.
          </p>
        </div>

        <div className="relative mt-14">
          {services.map((service, i) => {
            const isLast = i === services.length - 1;
            return (
              <div
                key={service.title}
                // Extra height = scroll distance the card stays pinned for.
                // Last card doesn't need it — nothing scrolls over it after.
                className={`relative ${isLast ? "" : SLOT_HEIGHT}`}>
                <div
                  className="sticky"
                  style={{
                    top: `${STICKY_OFFSET + i * STICKY_STEP}px`,
                    zIndex: i + 1,
                  }}>
                  <article className="flex flex-col overflow-hidden rounded-3xl border border-brand-950/8 bg-white lg:flex-row lg:items-start">
                    <div className="flex flex-1 flex-col justify-center gap-5 p-8 sm:p-10 lg:p-12">
                      <span className="text-xs font-semibold text-accent-dark">
                        {service.index}
                      </span>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold tracking-tight text-brand-950 sm:text-3xl">
                          {service.title}
                        </h3>
                        {service.badge && (
                          <span className="rounded-full border border-accent-dark/20 bg-accent-dark/10 px-3 py-1 text-xs font-medium text-accent-dark">
                            {service.badge}
                          </span>
                        )}
                      </div>
                      <p className="max-w-md text-sm leading-relaxed text-gray-600">
                        {service.description}
                      </p>
                      {service.cta && (
                        <a
                          href={service.cta.href}
                          className="mt-2 inline-flex w-fit items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-950">
                          {service.cta.label}
                          <span className="flex items-center gap-2.5 divider-x divide-white border-white/20 pl-3">
                            <FaGooglePlay size={17} />
                            <FaApple size={20} />
                          </span>
                        </a>
                      )}
                    </div>

                    <div className="relative min-h-80 w-full rounded-xl  p-4 shrink-0 sm:min-h-100 lg:h-auto lg:w-[42%]">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 42vw, 100vw "
                        className="object-cover rounded-4xl p-4"
                      />
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
