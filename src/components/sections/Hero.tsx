"use client";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const stats = [
  { value: "40M+", label: "Merchants in Nigeria" },
  { value: "₦0", label: "Recurring charges" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[url(/home-hero-banner.webp)] bg-no-repeat bg-center bg-cover">
      <div className="absolute inset-0 bg-linear-to-t from-brand-950 via-brand-950/60 to-brand-950/70" />

      <div className="relative flex min-h-200 flex-col">
        <Container className="flex flex-1 flex-col justify-between gap-16 pb-10 pt-6 sm:pb-16">
          <div className="flex flex-col gap-3 mt-28">
            <span className="inline-flex w-fit items-center gap-2 font-mono text-md uppercase tracking-[0.15em] text-white/70">
              <span className="h-2 w-2 rounded-xs bg-accent" />
              Coming to Nigeria?
              {/* Land Ready */}
            </span>
            <h1 className="max-w-3xl text-xl font-medium leading-[1.08] tracking-tight text-white sm:text-3xl md:text-6xl">
              Your money should work
              <br />
              the moment you land.
            </h1>
          </div>

          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-4">
              {/* <dl className="flex gap-10 sm:gap-14">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col gap-1">
                    <dd className="text-3xl font-semibold text-white sm:text-4xl">{stat.value}</dd>
                    <dt className="text-sm text-white/60">{stat.label}</dt>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-white/60">
                One account. One card. One less thing to worry about when you land.
              </p> */}
            </div>

            <div className="flex flex-col gap-6 lg:max-w-md lg:items-start">
              <p className="text-sm leading-relaxed text-white/70 sm:text-base">
                {/* Fund your Enterra account in USD, GBP or EUR and spend in naira across Nigeria with
                one card and app. Set things up before your trip, so you are not figuring out
                payments after you arrive. */}
                Fund the Enterra app in FX before you fly, and spend in Naira when you land.
              </p>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Button
                  href="#get-app"
                  variant="primary"
                  className="justify-center bg-white text-black!">
                  Get Your Enterra Card
                </Button>
                <Button
                  href="how-it-works"
                  variant="ghost"
                  className="justify-center border border-white/15 bg-white/10 backdrop-blur">
                  See How It Works
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
