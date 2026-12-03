export interface InternalLinkTarget {
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
}

export const relatedPagesMap: Record<string, InternalLinkTarget[]> = {
  "/about": [
    {
      title: "Maternity & Pediatric Services",
      description:
        "Explore our core specialties in maternity care, obstetrics, gynecology, women's health, and child care.",
      href: "/#services",
      ctaLabel: "View Services",
    },
    {
      title: "Hospital Gallery",
      description:
        "Browse organized spaces for our Rajapeth hospital exterior, reception, and consultation areas.",
      href: "/gallery",
      ctaLabel: "Explore Gallery",
    },
    {
      title: "Book a Consultation",
      description:
        "Call +91 72125 65747 or send an online enquiry to confirm OPD timings.",
      href: "/contact#appointment-form",
      ctaLabel: "Contact Us",
    },
  ],
  "/blog": [
    {
      title: "Meet Dr. Pranjal Rajesh Sharma",
      description:
        "Learn about our associated Obstetrician and Gynecologist (MBBS, DGO) in Amravati.",
      href: "/about",
      ctaLabel: "About Doctor & Hospital",
    },
    {
      title: "Maternity & Child Health Services",
      description:
        "See how our clinical consultations support expecting mothers, women, and children.",
      href: "/#services",
      ctaLabel: "Explore Services",
    },
    {
      title: "Enquire About an Appointment",
      description:
        "Have a question from an article? Reach our hospital desk in Rajapeth, Amravati.",
      href: "/contact#appointment-form",
      ctaLabel: "Book Consultation",
    },
  ],
  "/gallery": [
    {
      title: "About Sharma Hospital",
      description:
        "Read about our maternal and pediatric healthcare philosophy in Amravati.",
      href: "/about",
      ctaLabel: "About Us",
    },
    {
      title: "Health Education Blog",
      description:
        "Read practical pregnancy, newborn, women's health, and child care articles.",
      href: "/blog",
      ctaLabel: "Read Blog",
    },
    {
      title: "Directions & Contact",
      description:
        "Get Google Maps directions to Badnera Road, Opposite Dussehra Maidan, Rajapeth.",
      href: "/contact",
      ctaLabel: "Get Directions",
    },
  ],
  "/contact": [
    {
      title: "About Our Hospital & Doctor",
      description:
        "Learn more about Sharma Children And Maternity Hospital and Dr. Pranjal Rajesh Sharma.",
      href: "/about",
      ctaLabel: "Learn More",
    },
    {
      title: "Medical Specialties",
      description:
        "Review our maternity, obstetrics, gynecology, and pediatric consultation areas.",
      href: "/#services",
      ctaLabel: "View Specialties",
    },
    {
      title: "Patient Health Blog",
      description:
        "Explore helpful articles on antenatal checkups, nutrition, and newborn care.",
      href: "/blog",
      ctaLabel: "Visit Blog",
    },
  ],
};
