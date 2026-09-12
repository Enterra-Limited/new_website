import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import TransactionCard from "@/components/ui/TransactionCard";
import { howItWorksSteps } from "@/lib/site-data";

export default function UseYourCard() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container className="grid gap-16 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="How it works"
            title="Get set up in three simple steps"
            subtitle="From sign-up to your first tap, Enterra is designed to get you spending in minutes."
          />

          <ol className="flex flex-col gap-8">
            {howItWorksSteps.map((step, index) => (
              <li key={step.number} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-950 text-sm font-semibold text-white">
                    {step.number}
                  </span>
                  {index < howItWorksSteps.length - 1 && (
                    <span className="mt-2 w-px flex-1 bg-brand-950/15" />
                  )}
                </div>
                <div className="pb-2">
                  <h3 className="text-base font-semibold text-brand-950">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative">
          <ImagePlaceholder
            label="App preview"
            className="aspect-[4/5] w-full max-w-md rounded-[2.5rem] lg:ml-auto"
          />
          <TransactionCard className="absolute -bottom-8 -left-4 sm:-left-8" />
        </div>
      </Container>
    </section>
  );
}
