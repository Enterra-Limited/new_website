import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Banner from "@/components/sections/Banner";
import HowItWorksHero from "@/components/sections/HowItWorksHero";
import Steps from "@/components/sections/Steps";
import CurrencyConverter from "@/components/sections/CurrencyConverter";

export default function HowItWorksPage() {
  return (
    <>
      <Navbar />
      <HowItWorksHero />
      <Steps />
      <CurrencyConverter />
      <Banner />
      <Footer />
    </>
  );
}
