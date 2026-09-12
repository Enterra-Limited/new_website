import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import AppAndCard from "@/components/sections/AppAndCard";
import OurServices from "@/components/sections/OurServices";
import Features from "@/components/sections/Features";
import UseYourCard from "@/components/sections/UseYourCard";
import FAQSection from "@/components/sections/FAQSection";
import Testimonials from "@/components/sections/Testimonials";
import Banner from "@/components/sections/Banner";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Hero />
        <AppAndCard />
        <OurServices />
        <Features />
        <UseYourCard />
        <FAQSection />
        <Testimonials />
        <Banner />
      </main>
      <Footer />
    </>
  );
}
