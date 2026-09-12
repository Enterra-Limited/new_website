import PageHero from "@/components/sections/PageHero";
import FeaturesGrid from "@/components/features/FeaturesGrid";
import Banner from "@/components/sections/Banner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function FeaturesPage() {
  return (
    <>
      <Navbar />
      <PageHero
        eyebrow="Features"
        title={
          <>
            Built for how you actually
            <br />
            spend in Nigeria
          </>
        }
        description="From sign-up to spending in Nigeria — here's how Enterra makes your money work for you, no matter where you're coming from."
        backgroundImage="/features-hero.webp"
      />
      <FeaturesGrid />
      <Banner />
      <Footer />
    </>
  );
}
