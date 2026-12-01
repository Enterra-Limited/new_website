import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import AppAndCard from "@/components/sections/AppAndCard";
import OurServices from "@/components/sections/OurServices";
// import Features from "@/components/sections/Features";
import FAQSection from "@/components/sections/FAQSection";
import Testimonials from "@/components/sections/Testimonials";
import Banner from "@/components/sections/Banner";
import UseYourCard from "@/components/sections/UseYourCard";
import CurrencyConverter from "@/components/sections/CurrencyConverter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Hero />
        <Problem />
        <AppAndCard />
        <CurrencyConverter />
        {/* <Features /> */}
        <OurServices />
        <UseYourCard />
        <FAQSection />
        <Testimonials />
        <Banner />
      </main>
      <Footer />
    </>
  );
}
