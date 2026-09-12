import type { Metadata } from "next";
import { HiOutlineFaceFrown } from "react-icons/hi2";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <section className="flex min-h-[75vh] flex-col items-center justify-center bg-brand-950 px-6 text-center">
        <Container className="flex flex-col items-center gap-6 py-32">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
            <HiOutlineFaceFrown size={26} />
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
            Error 404
          </span>
          <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">
            Lost in transit
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
            The page you&apos;re looking for doesn&apos;t exist or may have
            moved. Let&apos;s get you back on track.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <Button href="/" variant="primary">
              Back to homepage
            </Button>
            <Button href="/#how-it-works" variant="ghost">
              How it works
            </Button>
          </div>
        </Container>
      </section>
      <Footer />
    </>
  );
}
