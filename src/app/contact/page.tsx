import ContactImages from "@/components/ContactImages";
import ContactInfoCards from "@/components/ContactInfoCards";
import ContactForm from "@/components/form/ContactForm";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Banner from "@/components/sections/Banner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Enterra",
  description: "Have a question or need help? Get in touch with the Enterra team.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#f2f1ee] px-6 py-16 sm:px-8 mt-20">
        <div className="mx-auto container text-center">
          <p className="flex items-center justify-center gap-2 text-xs font-medium tracking-[0.15em] text-[#8a8780]">
            <span
              aria-hidden
              className="inline-block h-1.5 w-1.5 bg-[#8a8780]"
            />
            CONTACT US
          </p>
          <h1 className="mt-4 text-[44px] font-semibold leading-tight text-[#1c1c1a] sm:text-[52px]">
            Get in touch
          </h1>
          <p className="mt-3 text-[15px] leading-6 text-[#6b6863]">
            Have a question or need help? Our team is here for you.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-330 rounded-3xl bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-8 lg:flex-row">
            <ContactImages />
            <div className="flex-1">
              <ContactForm />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-330">
          <ContactInfoCards />
        </div>
      </main>
      <Banner />
      <Footer />
    </>
  );
}
