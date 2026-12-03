export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  heroDescription: string;
  image: string;
  imageAlt: string;
  details: string[];
  iconName:
    | "HeartHandshake"
    | "Stethoscope"
    | "ShieldCheck"
    | "CalendarCheck"
    | "Baby"
    | "HeartPulse";
  category: "Maternity" | "Gynecology" | "Pediatrics";
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  overview: string[];
  understanding: string[];
  importanceOfConsultation: string[];
  guidancePoints: string[];
  whenToConsult: string[];
  whatToExpect: string[];
  relatedSlugs: string[];
  faqs: FAQItem[];
}

export type BlogCategory =
  | "Pregnancy Care"
  | "Women's Health"
  | "Gynecology"
  | "Newborn Care"
  | "Child Health"
  | "Parenting Tips"
  | "General Health Awareness";

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  author: string;
  authorRole: string;
  featured?: boolean;
  sections: BlogSection[];
  faqs: FAQItem[];
  disclaimer: string;
}

export type GalleryCategory =
  | "All Photos"
  | "Hospital Exterior"
  | "Hospital Interior"
  | "Facilities"
  | "Medical Environment";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All Photos">;
  caption: string;
  src: string | null;
  alt: string;
  sourceNote: string;
}

export interface DoctorProfile {
  name: string;
  specialty: string;
  qualifications: string;
  registrationNote: string;
  image: string | null;
  bio: string;
  focusAreas: string[];
  consultationNote: string;
}
