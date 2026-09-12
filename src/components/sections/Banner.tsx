import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

export default function Banner() {
  return (
    <section className="bg-cream">
      <ImagePlaceholder
        label="Lifestyle photo"
        className="h-72 w-full sm:h-96 md:h-[420px]"
      />

      <div className="relative overflow-hidden bg-gradient-to-r from-brand-950 to-accent-dark">
        <Container className="grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:py-20">
          <div className="flex flex-col gap-4">
            <span className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              <span className="h-1.5 w-1.5 rounded-sm bg-current" />
              Limited early access
            </span>
            <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Nigeria trip coming up?
            </h2>
            <p className="text-base text-white/70">
              Get card-ready before you land.
            </p>
            <Button href="#get-app" variant="secondary" className="mt-2 w-fit">
              Get Your Enterra Card
            </Button>
          </div>

          <div className="relative hidden justify-self-end lg:block">
            <ImagePlaceholder
              tone="dark"
              label="App preview"
              className="h-72 w-56 rounded-[2rem]"
            />
          </div>
        </Container>
      </div>
    </section>
  );
}
