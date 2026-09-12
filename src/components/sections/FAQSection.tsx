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
          title="Frequently asked questions"
          subtitle="Everything you need to know about Enterra."
          align="center"
          className="mx-auto items-center text-center"
        />
        <FAQAccordion items={faqs} className="max-w-3xl" />
      </Container>
    </section>
  );
}
