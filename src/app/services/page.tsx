import { ServicesHero } from "@/components/services/ServicesHero";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { ServiceMap } from "@/components/services/ServiceMap";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { homeFaqs } from "@/data/faqs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title:
    "Healthcare Services | Maternity, Gynecology & Pediatrics in Amravati",
  description:
    "Explore maternity care, obstetrics, gynecology, pregnancy consultation, women's healthcare, pediatric care, child health consultation, and newborn care in Amravati.",
  path: "/services",
  keywords: [
    "Maternity Care in Amravati",
    "Obstetrics and Gynecology Amravati",
    "Pediatric Care in Amravati",
    "Women's Healthcare in Amravati",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <ServiceMap />
      <FAQAccordion
        faqs={homeFaqs}
        title="Medical Services FAQs"
        subtitle="Common questions about consultations and services at Sharma Children And Maternity Hospital."
        eyebrow="Services FAQ"
        sectionId="services-faq"
        bgClassName="bg-[#F7FAFD]"
      />
      <ServiceCTA />
    </>
  );
}
