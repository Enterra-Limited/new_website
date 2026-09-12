type PageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  backgroundImage: string;
};

export default function PageHero({ eyebrow, title, description, backgroundImage }: PageHeroProps) {
  return (
    <section
      className="relative isolate overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="absolute inset-0 bg-linear-to-t from-brand-950 via-brand-950/60 to-brand-950/70" />

      <div className="relative flex min-h-[520px] flex-col justify-end pb-14 pt-40 sm:min-h-[600px] sm:pb-20">
        <div className="mx-auto flex w-full container flex-col gap-5 px-6 sm:px-8">
          <span className="inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-white/70">
            <span className="h-2 w-2 rounded-xs bg-accent" />
            {eyebrow}
          </span>
          <h1 className="max-w-2xl text-3xl font-medium leading-[1.1] tracking-tight text-white sm:text-4xl md:text-6xl">
            {title}
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
