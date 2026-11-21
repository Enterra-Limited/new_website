import Container from "@/components/ui/Container";
import { appCardHighlights } from "@/lib/site-data";
import Image from "next/image";
import { AppleIcon, PlayStoreIcon } from "./UseYourCard";
import { FaGooglePlay, FaApple } from "react-icons/fa6";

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
              Your App &amp; Card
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
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-lg bg-accent px-5 py-4 text-sm font-semibold text-white transition hover:bg-brand-900">
              Get Enterra App
              <span className="flex items-center gap-2.5 divider-x divide-white border-white/20 pl-3">
                <FaGooglePlay size={20} />
                <FaApple size={23} />
              </span>
            </a>
          </div>
        </div>
        <div className="relative mt-14">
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
          </div>

          {/* <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-white to-transparent dark:from-brand-950 sm:w-20" /> */}
        </div>
      </Container>
    </section>
  );
}
