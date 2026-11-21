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
        description="Card controls, clear rates and easy top-ups. Everything you need to keep track of your money while you are in Nigeria."
        backgroundImage="/scan-card.png"
      />
      <FeaturesGrid />
      <Banner />
      <Footer />
    </>
  );
}
