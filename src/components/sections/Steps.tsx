"use client";

import { useState } from "react";
import Image from "next/image";
import { HiArrowsUpDown } from "react-icons/hi2";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

type Step = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  panel: "gradient" | "plain";
};

const steps: Step[] = [
  {
    title: "Create Your Account",
    description:
      "Sign up from wherever you are. Complete your identity checks before your trip, so you are not trying to solve banking on arrival.",
    image: "/step-1.png",
    imageAlt: "Enterra app sign up screen",
    panel: "gradient",
  },
  {
    title: "Fund Your Account",
    description:
      "Add supported USD, GBP or EUR funding through an available funding method. See the applicable exchange rate before you convert.",
    image: "/step-2.png",
    imageAlt: "Enterra app add money screen",
    panel: "gradient",
  },
  {
    title: "Request a Card",
    description:
      "Request for your Enterra Card  on the app; supply your arrival date and delivery details.",
    image: "/step-3.png",
    imageAlt: "Enterra Naira card",
    panel: "plain",
  },
  {
    title: "Receive Your Card",
    description:
      "Upon arrival, our agents will welcome you at the airport with your Enterra card package; so you have one less thing to worry about.",
    // "Choose the available delivery or collection option for your trip, then have your Naira card ready for your time in Nigeria.",
    image: "/step-3.png",
    imageAlt: "Enterra Naira card",
    panel: "plain",
  },
  {
    title: "Spend in Nigeria",
    description:
      "Pay in stores and online, use supported ATMs when you need cash and keep track of your spending in the app.",
    image: "/step-4.png",
    imageAlt: "Enterra app wallet balance and transactions",
    panel: "gradient",
  },
];

export default function Steps() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = steps[activeIndex];

  return (
    <section className="bg-cream-100 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">
              <span className="h-1.5 w-1.5 rounded-sm bg-current" />
              How it works
            </span>
            <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-brand-950 sm:text-4xl">
              Get ready for Nigeria in a few simple steps.
            </h2>
          </div>

          <Button
            href="#get-app"
            variant="primary"
            className="w-fit shrink-0 bg-accent text-white">
            Get Enterra App
            <span className="flex items-center gap-2.5 divider-x divide-white border-white/20 pl-3">
              <FaGooglePlay size={17} />
              <FaApple size={20} />
            </span>
          </Button>
        </div>

        <div className="mt-12 grid gap-24 lg:grid-cols-2 lg:items-start">
          {/* Step list */}
          <div
            role="list"
            className="flex flex-col gap-3">
            {steps.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={step.title}
                  role="listitem"
                  tabIndex={0}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(index);
                    }
                  }}
                  className={`flex cursor-pointer items-start gap-4 rounded-2xl p-5 outline-none transition ${
                    isActive ?
                      "border border-brand-900 bg-white"
                    : "border border-transparent bg-brand-950/5 hover:bg-brand-950/8"
                  }`}>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      isActive ? "bg-brand-900 text-white" : "bg-brand-950/10 text-brand-900"
                    }`}>
                    <HiArrowsUpDown size={16} />
                  </span>
                  <div className="flex flex-col gap-2">
                    <p className="font-medium text-brand-950">{step.title}</p>
                    {isActive && (
                      <p className="text-sm leading-relaxed text-gray-600">{step.description}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Visual panel */}
          <div
            className={`relative overflow-hidden rounded-3xl lg:aspect-auto lg:h-full lg:min-h-140 ${
              active.panel === "gradient" ?
                "bg-linear-to-br from-brand-700 via-brand-900 to-brand-950"
              : "bg-brand-950/5 min-h-300"
            }`}>
            <Image
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="220px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
