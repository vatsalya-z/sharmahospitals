import type { FAQItem } from "@/types";
import { FAQAccordion } from "@/components/common/FAQAccordion";

interface ServiceFAQProps {
  faqs: FAQItem[];
  serviceTitle: string;
}

export function ServiceFAQ({ faqs, serviceTitle }: ServiceFAQProps) {
  return (
    <FAQAccordion
      faqs={faqs}
      title={`${serviceTitle} — Frequently Asked Questions`}
      subtitle={`Common patient questions about ${serviceTitle.toLowerCase()} consultations at Sharma Children And Maternity Hospital.`}
      eyebrow="Service FAQ"
      sectionId="service-faq"
      bgClassName="bg-[#F7FAFD]"
    />
  );
}
