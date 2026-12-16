"use client";

import { useMemo, useState } from "react";
import { HiChevronDown } from "react-icons/hi2";
import Container from "@/components/ui/Container";

// Placeholder rates — replace with a live FX feed.
const RATES: Record<string, { rate: number; label: string; flag: string }> = {
  GBP: { rate: 1580, label: "GBP", flag: "🇬🇧" },
  USD: { rate: 1530, label: "USD", flag: "🇺🇸" },
  EUR: { rate: 1650, label: "EUR", flag: "🇪🇺" },
};

export default function CurrencyConverter() {
  const [currency, setCurrency] = useState<keyof typeof RATES>("GBP");
  const [amount, setAmount] = useState<string>("0");

  const { rate } = RATES[currency];

  const nairaValue = useMemo(() => {
    const parsed = parseFloat(amount);
    if (Number.isNaN(parsed)) return 0;
    return parsed * rate;
  }, [amount, rate]);

  return (
    <section className="bg-cream-100 py-20 sm:py-28">
      <Container className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">
          <span className="h-1.5 w-1.5 rounded-sm bg-current" />
          Currency conversion
        </span>
        <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-brand-950 sm:text-4xl">
          Know your rate before you spend.
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base">
          When you bring dollars, pounds or euros to Nigeria, you should know
          what you are getting in naira. Enterra shows the applicable exchange
          rate before you convert, so you can see what your money becomes
          instead of guessing.
        </p>

        <p className="mt-4 text-sm font-medium text-brand-950">
          Enter an amount. Choose your currency. See the naira value.
        </p>

        <div className="relative mt-6 w-full max-w-xl rounded-3xl border border-brand-950/10 bg-white p-6 text-left sm:p-8">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-950/5 px-3 py-1.5 text-xs font-semibold text-brand-950">
            <span className="h-1.5 w-1.5 rounded-full bg-gray-400" />
            Converter unavailable right now. Coming soon.
          </span>

          <div className="opacity-50">
            {/* Source amount */}
            <div className="flex items-center justify-between gap-4">
              <label className="flex-1">
                <span className="sr-only">Amount in {currency}</span>
                <span className="flex items-center gap-1 text-3xl font-semibold text-brand-950 sm:text-4xl">
                  <span aria-hidden>
                    {currency === "USD" ? "$" : currency === "EUR" ? "€" : "£"}
                  </span>
                  <input
                    disabled
                    type="number"
                    min={0}
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full cursor-not-allowed bg-transparent outline-none"
                  />
                </span>
              </label>

              <div className="relative shrink-0">
                <select
                  disabled
                  value={currency}
                  onChange={(e) =>
                    setCurrency(e.target.value as keyof typeof RATES)
                  }
                  className="cursor-not-allowed appearance-none rounded-full border border-brand-950/10 bg-cream-100 py-2 pl-3 pr-8 text-sm font-medium text-brand-950 outline-none"
                  aria-label="Currency to convert from"
                >
                  {Object.entries(RATES).map(([code, { label, flag }]) => (
                    <option key={code} value={code}>
                      {flag} {label}
                    </option>
                  ))}
                </select>
                <HiChevronDown
                  size={16}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-brand-950/60"
                />
              </div>
            </div>

            <p className="mt-1 text-xs text-gray-500">
              Exchange rate 1 {currency} = ₦{rate.toLocaleString()}
            </p>

            {/* Divider with direction indicator */}
            <div className="relative my-6 border-t border-brand-950/10">
              <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand-950/10 bg-white text-brand-950">
                <HiChevronDown size={16} />
              </span>
            </div>

            {/* Naira result */}
            <div className="flex items-center justify-between gap-4">
              <p className="flex-1 text-3xl font-semibold text-brand-950 sm:text-4xl">
                ₦
                {nairaValue.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
              <span className="flex shrink-0 items-center gap-2 rounded-full border border-brand-950/10 bg-cream-100 py-2 px-3 text-sm font-medium text-brand-950">
                <span aria-hidden>🇳🇬</span>
                NGN
              </span>
            </div>
          </div>
        </div>

        <p className="mt-6 text-sm text-gray-500">
          Any applicable conversion cost is shown upfront.
        </p>
      </Container>
    </section>
  );
}
