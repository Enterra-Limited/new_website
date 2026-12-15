import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Image from "next/image";

export default function Banner() {
  return (
    <section className="min-h-100 bg-(url) bg-[url(/guy-with-glass.jpg)] bg-no-repeat bg-center bg-cover">
      <div className="relative min-h-200 overflow-hidden from-brand-950 to-accent-dark bg-(url) flex items-end justify-end">
        <Container className="m-2 bg-[url(/banner-pattern.png)] bg-no-repeat bg-center bg-cover grid gap-10 lg:grid-cols-2 rounded-2xl lg:items-center">
          <div className="flex flex-col gap-4">
            <span className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              <span className="h-1.5 w-1.5 rounded-sm bg-current" />
              Limited early access
            </span>
            <h2 className="max-w-lg text-5xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Nigeria trip coming up? Arrive ready.
            </h2>
            <p className="max-w-lg text-base text-white">
              Set up your Enterra account before your flight, fund in your preferred supported
              currency and have a Naira card ready for your first ride, your first meal and
              everything after.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              {/* <Button
                href="#get-app"
                variant="secondary"
                className="w-fit">
                Get Early Access
              </Button> */}
              <Button
                href="#get-app"
                variant="ghost"
                className="w-fit border border-white/30 text-white">
                Get Your Enterra Card
              </Button>
            </div>
          </div>

          <div className="relative hidden justify-end lg:block">
            <Image
              width={858}
              height={408}
              src={"/hand-holding-phone.png"}
              alt="hold-phone"
              className="aspect-858/408 h-80 min-w-120 rounded-4xl object-contain"
            />
          </div>
        </Container>
      </div>
    </section>
  );
}
