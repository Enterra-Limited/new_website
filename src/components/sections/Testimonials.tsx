"use client";

import { useRef } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import Container from "@/components/ui/Container";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { testimonials } from "@/lib/site-data";

export default function Testimonials() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: "left" | "right") => {
    const node = scrollerRef.current;
    if (!node) return;
    const amount = node.clientWidth * 0.8 * (direction === "left" ? -1 : 1);
    node.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section className="bg-cream-100 py-20 sm:py-28">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <span className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">
              <span className="h-1.5 w-1.5 rounded-sm bg-current" />
              Testimonial
            </span>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-brand-950 sm:text-4xl">
              What our customers say
            </h2>
          </span>

          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <button
              type="button"
              aria-label="Previous testimonials"
              onClick={() => scrollBy("left")}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-950 shadow-sm transition hover:bg-brand-950 hover:text-white"
            >
              <HiChevronLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              onClick={() => scrollBy("right")}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-950 shadow-sm transition hover:bg-brand-950 hover:text-white"
            >
              <HiChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="mt-12 flex snap-x gap-6 overflow-x-auto pb-4 no-scrollbar"
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="flex w-[85%] shrink-0 snap-start gap-5 rounded-2xl bg-white p-6 sm:w-[420px]"
            >
              <div className="flex flex-1 flex-col justify-between gap-6">
                <p className="text-sm leading-relaxed text-gray-700">
                  {testimonial.quote}
                </p>
                <p className="text-sm font-semibold text-brand-950">
                  {testimonial.name}
                </p>
              </div>
              <ImagePlaceholder className="h-28 w-24 shrink-0 rounded-xl" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
