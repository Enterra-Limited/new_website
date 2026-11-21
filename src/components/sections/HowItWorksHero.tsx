export default function HowItWorksHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[url(/how-it-works-hero.jpg)] bg-cover bg-center bg-no-repeat">
      <div className="absolute inset-0 bg-linear-to-t from-brand-950 via-brand-950/60 to-brand-950/70" />

      <div className="relative flex min-h-160 flex-col justify-end pb-14 pt-40 sm:min-h-180 sm:pb-20">
        <div className="mx-auto flex w-full container flex-col gap-5 px-6 sm:px-8">
          <span className="inline-flex w-fit items-center gap-2 text-xs uppercase tracking-[0.15em] text-white/70">
            <span className="h-2 w-2 rounded-xs bg-accent" />
            How it works
          </span>
          <h1 className="max-w-2xl text-3xl font-medium leading-[1.1] tracking-tight text-white sm:text-4xl md:text-6xl">
            Fund in foreign currency.
            <br />
            Spend in naira.
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            Set up before your trip, fund in a supported currency and arrive ready to spend.
            Enterra is built to make the money part of your Nigeria trip feel straightforward.
          </p>
        </div>
      </div>
    </section>
  );
}
