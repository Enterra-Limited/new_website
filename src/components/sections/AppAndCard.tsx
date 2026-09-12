import { FaApple, FaGooglePlay } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { appCardHighlights } from "@/lib/site-data";

export default function AppAndCard() {
  return (
    <section id="get-app" className="bg-cream py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">
              <span className="h-1.5 w-1.5 rounded-sm bg-current" />
              Your App &amp; Card
            </span>
            <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-brand-950 sm:text-4xl md:text-[2.75rem]">
              Your reliable physical card
            </h2>
          </div>

          <div className="flex max-w-md flex-col gap-4 lg:items-end lg:text-right">
            <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
              Delivered on arrival at any Nigerian airport or straight to
              your door. Tap at POS terminals, withdraw at ATMs, pay online —
              everywhere Verve is accepted.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-full bg-brand-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-900"
            >
              Get Enterra App
              <span className="flex items-center gap-1.5 border-l border-white/20 pl-3">
                <FaGooglePlay size={14} />
                <FaApple size={16} />
              </span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex snap-x gap-6 overflow-x-auto pb-4 no-scrollbar">
          {appCardHighlights.map((item) => (
            <div
              key={item.label}
              className="relative aspect-[4/5] w-64 shrink-0 snap-start overflow-hidden rounded-3xl sm:w-72"
            >
              <ImagePlaceholder className="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-brand-950/10 to-transparent" />
              <p className="absolute inset-x-0 bottom-0 p-5 text-sm font-medium leading-snug text-white">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
