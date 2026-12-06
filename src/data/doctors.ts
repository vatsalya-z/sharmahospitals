import { associatedDoctors } from "@/data/hospital";
import type { DoctorProfile, FAQItem } from "@/types";

export const doctorsList: DoctorProfile[] = associatedDoctors;

export interface DoctorSpecialtyItem {
  title: string;
  description: string;
  iconName:
    | "Stethoscope"
    | "ShieldCheck"
    | "HeartHandshake"
    | "Users"
    | "Baby"
    | "HeartPulse";
}

export const doctorSpecialties: DoctorSpecialtyItem[] = [
  {
    title: "Obstetrics",
    description:
      "Routine antenatal monitoring, pregnancy guidance, and attentive obstetric care for expecting mothers.",
    iconName: "Stethoscope",
  },
  {
    title: "Gynecology",
    description:
      "Consultations for menstrual concerns, PCOS/PCOD, and routine gynecological evaluations.",
    iconName: "ShieldCheck",
  },
  {
    title: "Maternity Care",
    description:
      "Supportive care across every trimester of pregnancy through childbirth preparation and postnatal recovery.",
    iconName: "HeartHandshake",
  },
  {
    title: "Women's Healthcare",
    description:
      "Respectful, confidential healthcare consultations tailored to women's wellness across life stages.",
    iconName: "Users",
  },
  {
    title: "Pediatric Care",
    description:
      "Gentle medical attention for newborns, infants, and children in a calm, family-friendly environment.",
    iconName: "Baby",
  },
  {
    title: "Child Healthcare",
    description:
      "Growth monitoring, preventive wellness visits, and guidance for common childhood health concerns.",
    iconName: "HeartPulse",
  },
];

export const doctorsFaqs: FAQItem[] = [
  {
    id: "doc-faq-1",
    question: "How can I book an appointment with a doctor?",
    answer:
      "You can enquire about an appointment by calling +91 76203 13026 or submitting your details through our Contact & Appointment form on the Contact page.",
  },
  {
    id: "doc-faq-2",
    question: "Which medical specialties are associated with the hospital?",
    answer:
      "Sharma Children And Maternity Hospital is associated with Obstetrics, Gynecology, Maternity Care, Women's Healthcare, Pediatric Care, Child Healthcare, and General Physician consultations.",
  },
  {
    id: "doc-faq-3",
    question: "Where is Sharma Children And Maternity Hospital located?",
    answer:
      "The hospital is situated at Badnera Road, Opposite Dussehra Maidan, Behind SBI Bank, Nawathe Plot, Rajapeth, Amravati, Maharashtra – 444605, India.",
  },
  {
    id: "doc-faq-4",
    question: "How can I contact the hospital?",
    answer:
      "You can call the hospital directly at +91 76203 13026 (0721-2565747) or send an appointment enquiry via our online Contact page.",
  },
  {
    id: "doc-faq-5",
    question: "How can I confirm doctor consultation timings?",
    answer:
      "Listed OPD hours are generally Monday to Sunday, 10:00 AM – 2:00 PM, subject to doctor availability. Please call +91 76203 13026 before visiting to confirm current consultation timings.",
  },
  {
    id: "doc-faq-6",
    question: "Does the hospital provide maternity and pediatric healthcare?",
    answer:
      "Yes. Alongside maternity, obstetrics, and gynecology consultations, the hospital provides pediatric and child healthcare consultations for newborns, infants, and children.",
  },
];
