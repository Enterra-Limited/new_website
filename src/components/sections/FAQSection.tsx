import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FAQAccordion from "@/components/ui/FAQAccordion";
import { faqs } from "@/lib/site-data";

export default function FAQSection() {
  return (
    <section id="faq" className="bg-cream-100 py-20 sm:py-28">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions you might have before you land."
          subtitle="Because the last thing you need on a Nigeria trip is a money surprise."
          align="center"
          className="mx-auto items-center text-center"
        />
        <FAQAccordion items={faqs} className="max-w-3xl" />
      </Container>
    </section>
  );
}
