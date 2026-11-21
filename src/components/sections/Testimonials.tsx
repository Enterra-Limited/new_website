"use client";

import { useEffect, useRef, useState } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import Container from "@/components/ui/Container";
import { testimonials } from "@/lib/site-data";
import Image from "next/image";

const GAP_PX = 24; // matches gap-6

export default function Testimonials() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const node = scrollerRef.current;
    if (!node) return;
    setCanScrollLeft(node.scrollLeft > 8);
    setCanScrollRight(node.scrollLeft < node.scrollWidth - node.clientWidth - 8);
  };

  useEffect(() => {
    updateScrollState();
    const node = scrollerRef.current;
    if (!node) return;
    node.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      node.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const scrollBy = (direction: "left" | "right") => {
    const node = scrollerRef.current;
    if (!node) return;
    const card = node.querySelector<HTMLElement>("[data-testimonial-card]");
    const amount = card ? card.offsetWidth + GAP_PX : node.clientWidth * 0.8;
    node.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className=" py-20 sm:py-28 bg-[#F7F7F7]">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <span className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">
              <span className="h-1.5 w-1.5 rounded-sm bg-current" />
              Testimonial
            </span>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-brand-950 sm:text-4xl">
              What our customers say.
            </h2>
            <p className="text-sm text-gray-600 sm:text-base">
              Real trips. Real spending. Less money stress.
            </p>
          </span>

          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <button
              type="button"
              aria-label="Previous testimonials"
              disabled={!canScrollLeft}
              onClick={() => scrollBy("left")}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-950/10 bg-white text-brand-950 transition hover:bg-brand-950 hover:text-white disabled:pointer-events-none disabled:opacity-30">
              <HiChevronLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              disabled={!canScrollRight}
              onClick={() => scrollBy("right")}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-950/10 bg-white text-brand-950 transition hover:bg-brand-950 hover:text-white disabled:pointer-events-none disabled:opacity-30">
              <HiChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          role="list"
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-6 pb-4 [-webkit-overflow-scrolling:touch]">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              data-testimonial-card
              role="listitem"
              tabIndex={0}
              className="relative flex w-[85%] shrink-0 snap-start gap-19 overflow-hidden rounded-2xl bg-white p-6 outline-none ring-brand-500 focus-visible:ring-2 sm:w-[calc((100%-1.5rem)/2)]">
              <div className="flex flex-col justify-between gap-4">
                <p className="text-sm leading-relaxed">{testimonial.quote}</p>
                <p className="text-sm font-semibold">{testimonial.name}</p>
              </div>

              <Image
                width={330}
                height={440}
                src={testimonial.image}
                alt={testimonial.name}
                className="h-100 shrink-0 rounded-xl object-cover"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
