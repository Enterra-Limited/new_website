import Container from "@/components/ui/Container";
import StoreLink from "@/components/ui/StoreLink";
// import { appCardHighlights } from "@/lib/site-data";
import Image from "next/image";
// import { AppleIcon, PlayStoreIcon } from "./UseYourCard";
import { FaGooglePlay, FaApple } from "react-icons/fa6";

type Service = {
  index: string;
  title: string;
  badge?: string;
  description: string;
  image: string;
  imageAlt: string;
  cta?: { label: string };
};

const services: Service[] = [
  {
    index: "01",
    title: "Naira Card & App",
    description:
      "Fund in your preferred supported currency and spend in naira across Nigeria. Manage your money, card and transactions from one simple app.",
    image: "/scan-card.png",
    imageAlt: "Man tapping a card to pay using his phone",
    cta: { label: "Get Enterra App" },
  },
  {
    index: "02",
    title: "Enterra eSIM",
    badge: "Coming Soon",
    description:
      "Land connected. Get mobile data and calling without the scramble for a local SIM. Your connection should be ready when you are.",
    image: "/esim.png",
    imageAlt: "Woman in a robe checking her phone at home",
  },
];

const STICKY_OFFSET = 40;
const STICKY_STEP = 24;
const SLOT_HEIGHT = "min-h-[45vh]"; // extra scroll room a card stays pinned for before being covered

export default function AppAndCard() {
  return (
    <section
      id="get-app"
      className="bg-cream py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">
              <span className="h-1.5 w-1.5 rounded-sm bg-current" />
              SOLUTIONS
            </span>
            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight text-brand-950 sm:text-4xl md:text-[2.75rem]">
              A Naira card without the Nigerian banking runaround.
            </h2>
          </div>

          <div className="flex max-w-md flex-col gap-4 lg:items-start lg:text-left">
            <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
              Get a physical Naira card designed for people coming into Nigeria. Have it delivered
              to your chosen Nigerian airport or address, then pay at POS, online and withdraw cash
              from supported ATMs — all from one account.
            </p>
            <StoreLink
              variant="unstyled"
              className="inline-flex items-center gap-3 rounded-lg bg-accent px-5 py-4 text-sm font-semibold text-white transition hover:bg-brand-900">
              Get Enterra App
              <span className="flex items-center gap-2.5 divider-x divide-white border-white/20 pl-3">
                <FaGooglePlay size={20} />
                <FaApple size={23} />
              </span>
            </StoreLink>
          </div>
        </div>
        <div className="relative mt-14">
          {services.map((service, i) => {
            const isLast = i === services.length - 1;
            return (
              <div
                key={service.title}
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
                        <StoreLink
                          variant="unstyled"
                          className="mt-2 inline-flex w-fit items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-950">
                          {service.cta.label}
                          <span className="flex items-center gap-2.5 divider-x divide-white border-white/20 pl-3">
                            <FaGooglePlay size={17} />
                            <FaApple size={20} />
                          </span>
                        </StoreLink>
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
        {/* <div className="relative mt-14">
          <div
            role="list"
            className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-6 pb-4">
            {appCardHighlights.map((item, index) => (
              <div
                key={item.label}
                role="listitem"
                tabIndex={0}
                className="relative aspect-4/5 min-w-106 shrink-0 snap-start overflow-hidden rounded-3xl outline-none ring-brand-500 focus-visible:ring-2 sm:w-72">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 640px) 288px, 256px"
                  className="object-cover"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-linear-to-t from-brand-950/80 via-brand-950/10 to-transparent" />
                <p className="absolute inset-x-0 bottom-0 p-9 text-lg font-medium leading-snug text-white">
                  {item.label}
                </p>
              </div>
            ))}
          </div>*/}

        {/* <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-white to-transparent dark:from-brand-950 sm:w-20" /> */}
        {/* </div>  */}
      </Container>
    </section>
  );
}
