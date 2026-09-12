import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Image from "next/image";

export default function Banner() {
  return (
    <section className="min-h-100 bg-(url) bg-[url(/guy-with-glass.jpg)] bg-no-repeat bg-center bg-cover">
      <div className="relative min-h-200 overflow-hidden from-brand-950 to-accent-dark bg-(url) flex items-end justify-end">
        <Container className=" bg-[url(/banner-pattern.png)] bg-no-repeat bg-center bg-cover grid gap-10 py-16 lg:grid-cols-2 rounded-2xl lg:items-center lg:py-20">
          <div className="flex flex-col gap-4">
            <span className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              <span className="h-1.5 w-1.5 rounded-sm bg-current" />
              Limited early access
            </span>
            <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Nigeria trip coming up?
            </h2>
            <p className="text-base text-white/70">Get card-ready before you land.</p>
            <Button
              href="#get-app"
              variant="secondary"
              className="mt-2 w-fit">
              Get Your Enterra Card
            </Button>
          </div>

          <div className="relative hidden justify-self-end lg:block">
            <Image
              width={858}
              height={408}
              src={"/hand-holding-phone.png"}
              alt="hold-phone"
              className="aspect-858/408 w-full max-w-sm rounded-4xl object-cover"
            />
          </div>
        </Container>
      </div>
    </section>
  );
}
