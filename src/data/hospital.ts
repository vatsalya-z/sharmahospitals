import type { DoctorProfile } from "@/types";

const rawWhatsapp = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917620313026"
).replace(/\D/g, "");

export const hospitalInfo = {
  name: "Sharma Children And Maternity Hospital",
  shortName: "Sharma Hospital",
  tagline: "Compassionate Care for Mothers and Children",
  city: "Amravati",
  state: "Maharashtra",
  country: "India",
  postalCode: "444605",
  address: {
    street: "Badnera Road, Opposite Dussehra Maidan, Behind SBI Bank, Nawathe Plot, Rajapeth",
    city: "Amravati",
    state: "Maharashtra",
    postalCode: "444605",
    country: "India",
    full: "Badnera Road, Opposite Dussehra Maidan, Behind SBI Bank, Nawathe Plot, Rajapeth, Amravati, Maharashtra – 444605, India",
  },
  phone: {
    display: "+91 76203 13026",
    landlineDisplay: "0721-2565747",
    href: "tel:+917620313026",
    raw: "+917620313026",
  },
  whatsapp: {
    enabled: rawWhatsapp.length >= 10,
    number: rawWhatsapp,
    display: "+91 76203 13026",
    href:
      rawWhatsapp.length >= 10
        ? `https://wa.me/${rawWhatsapp}?text=${encodeURIComponent(
            "Hello, I would like to enquire about an appointment at Sharma Children And Maternity Hospital, Amravati."
          )}`
        : null,
  },
  timings: {
    listed: "Monday – Sunday: 10:00 AM – 2:00 PM",
    note: "OPD consultation hours are subject to doctor availability. Please call +91 76203 13026 to confirm timings before visiting.",
  },
  maps: {
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sharma+Children+And+Maternity+Hospital+Badnera+Road+Opposite+Dussehra+Maidan+Behind+SBI+Bank+Nawathe+Plot+Rajapeth+Amravati+Maharashtra+444605",
    embedUrl:
      "https://www.google.com/maps?q=Sharma+Children+And+Maternity+Hospital+Badnera+Road+Rajapeth+Amravati+Maharashtra+444605&output=embed",
    googleBusinessProfileUrl: "https://share.google/zEeiwbWqh7GpEhij7",
  },
  specialties: [
    "Maternity Care",
    "Obstetrics",
    "Gynecology",
    "Women's Healthcare",
    "Pediatric Care",
    "Child Healthcare",
  ],
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "https://sharmamaternityhospital.in",
  // Verified social links can be added here once confirmed by the hospital
  socialLinks: [] as { label: string; href: string }[],
} as const;

export const associatedDoctors: DoctorProfile[] = [
  {
    name: "Dr. Pranjal Rajesh Sharma",
    specialty: "Gynaecologist & Obstetrician",
    qualifications: "MBBS, DGO",
    registrationNote:
      "Practicing Gynaecologist & Obstetrician at Sharma Children And Maternity Hospital, Rajapeth, Amravati.",
    // Keep null until an authentic portrait photograph is provided by the hospital
    image: null,
    bio: "Provides attentive, patient-friendly care for expectant mothers, routine antenatal consultations, pregnancy-related concerns, and women's gynecological health.",
    focusAreas: [
      "Antenatal & Pregnancy Care",
      "Obstetrics & Maternal Wellness",
      "Gynecological Consultations",
      "PCOS/PCOD & Menstrual Health",
    ],
    consultationNote:
      "Call +91 76203 13026 to confirm OPD consultation timings.",
  },
  {
    name: "Dr. Rajesh Sharma",
    specialty: "Paediatrician",
    qualifications: "DCH",
    registrationNote:
      "Consultant Paediatrician at Sharma Children And Maternity Hospital, Rajapeth, Amravati.",
    image: null,
    bio: "Provides dedicated pediatric and newborn healthcare consultations, supporting child growth, immunization, and childhood wellness at the hospital.",
    focusAreas: [
      "Newborn & Infant Care",
      "Child Health Consultations",
      "Growth & Developmental Monitoring",
      "Childhood Illness & Wellness Support",
    ],
    consultationNote:
      "Call +91 76203 13026 to confirm OPD schedule before visiting.",
  },
];
