import { FAQAccordion } from "@/components/common/FAQAccordion";
import { doctorsFaqs } from "@/data/doctors";

export function DoctorsFAQ() {
  return (
    <FAQAccordion
      faqs={doctorsFaqs}
      title="Frequently Asked Questions"
      subtitle="Answers to common questions about our doctors, specialties, OPD timings, and appointments."
      eyebrow="Doctors & OPD FAQ"
      sectionId="doctors-faq"
      bgClassName="bg-white"
    />
  );
}
