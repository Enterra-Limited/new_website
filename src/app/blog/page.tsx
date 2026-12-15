import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Banner from "@/components/sections/Banner";
import CategoryTag from "@/components/blog/CategoryTag";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <section className="mt-20 bg-cream-100 pb-20 pt-16 sm:pt-20">
        <Container className="flex flex-col gap-14">
          <div className="flex flex-col gap-4">
            <CategoryTag label="Blog" />
            <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight text-brand-950">
              Tips, guides, and insights <br /> for your journey to Nigeria.
            </h1>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-3xl bg-white px-6 py-20 text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-brand-950">
              No articles yet
            </h2>
            <p className="max-w-md text-sm text-gray-600 sm:text-base">
              We’re working on helpful guides and stories. Check back soon.
            </p>
            <Button
              href="/"
              variant="primary"
              className="mt-2 w-fit bg-accent text-white">
              Back to home
            </Button>
          </div>
        </Container>
      </section>
      <Banner />
      <Footer />
    </>
  );
}
