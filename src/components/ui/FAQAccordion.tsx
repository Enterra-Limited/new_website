"use client";

import { useState } from "react";
import { HiChevronDown } from "react-icons/hi2";

export interface FAQItemData {
  question: string;
  answer: string;
}

export default function FAQAccordion({
  items,
  className = "",
}: {
  items: FAQItemData[];
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={`flex w-full flex-col gap-4 ${className}`}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.question}
            className="rounded-2xl bg-white p-6 shadow-sm shadow-black/[0.03] transition-shadow"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-4 text-left"
            >
              <span className="text-sm font-semibold text-accent-dark">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-base font-medium text-brand-950 sm:text-lg">
                {item.question}
              </span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent-dark transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                <HiChevronDown size={18} />
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="ml-10 mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-[15px]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
