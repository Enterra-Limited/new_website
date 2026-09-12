"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

const navLinks = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Blog", href: "#blog" },
  { label: "Contact Us", href: "#contact" },
];

const stats = [
  { value: "40M+", label: "Merchants in Nigeria" },
  { value: "₦0", label: "Recurring charges" },
];

function Logo() {
  return (
    <a
      href="#"
      className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white">
        <span className="h-3 w-3 rounded-[2px] bg-brand-950" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">ENTERRA</span>
    </a>
  );
}

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="relative isolate overflow-hidden bg-brand-950">
      <ImagePlaceholder
        tone="dark"
        label="Hero photo — contactless card payment"
        className="absolute inset-0"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/60 to-brand-950/70" />

      <div className="relative flex min-h-screen flex-col">
        {/* Hero content */}
        <Container className="flex flex-1 flex-col justify-between gap-16 pb-10 pt-6 sm:pb-16">
          <div className="flex flex-col gap-5">
            <span className="inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-white/70">
              <span className="h-2 w-2 rounded-[2px] bg-emerald-400" />
              Land in Nigeria ready
            </span>
            <h1 className="max-w-3xl text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl">
              spend in naira,
              <br />
              Connect to internet &amp; more.
            </h1>
          </div>

          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <dl className="flex gap-10 sm:gap-14">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-1">
                  <dd className="text-3xl font-semibold text-white sm:text-4xl">{stat.value}</dd>
                  <dt className="text-sm text-white/60">{stat.label}</dt>
                </div>
              ))}
            </dl>

            <div className="flex flex-col gap-6 lg:max-w-md lg:items-start">
              <p className="text-sm leading-relaxed text-white/70 sm:text-base">
                Coming to Nigeria? Fund in any currency. Spend in Naira. Enterra gives you the card
                and app to transact effortlessly across 49M+ businesses.
              </p>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Button
                  href="#get-app"
                  variant="primary"
                  className="justify-center">
                  Get Your Enterra Card
                </Button>
                <Button
                  href="#how-it-works"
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
