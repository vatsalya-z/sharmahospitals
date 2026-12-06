import { DoctorsHero } from "@/components/doctors/DoctorsHero";
import { DoctorsIntroduction } from "@/components/doctors/DoctorsIntroduction";
import { DoctorsGrid } from "@/components/doctors/DoctorsGrid";
import { SpecialtiesSection } from "@/components/doctors/SpecialtiesSection";
import { WhyChooseUs } from "@/components/doctors/WhyChooseUs";
import { DoctorsFAQ } from "@/components/doctors/DoctorsFAQ";
import { DoctorsCTA } from "@/components/doctors/DoctorsCTA";
import { HospitalMap } from "@/components/doctors/HospitalMap";
import { buildPageMetadata, getPhysicianJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title:
    "Doctors in Amravati | Sharma Children And Maternity Hospital",
  description:
    "Meet the doctors associated with Sharma Children And Maternity Hospital in Rajapeth, Amravati, including Dr. Pranjal Rajesh Sharma (Obstetrician & Gynecologist) and Dr. Rajesh Sharma (DCH, Paediatrician).",
  path: "/doctors",
  keywords: [
    "Doctors in Amravati",
    "Gynecologist in Amravati",
    "Obstetrician in Amravati",
    "Paediatrician in Amravati",
    "Maternity Hospital in Amravati",
    "Child Healthcare in Amravati",
    "Dr. Pranjal Rajesh Sharma",
    "Dr. Rajesh Sharma",
  ],
});

export default function DoctorsPage() {
  const physicianJsonLd = getPhysicianJsonLd();

  return (
    <>
      <DoctorsHero />
      <DoctorsIntroduction />
      <DoctorsGrid />
      <SpecialtiesSection />
      <WhyChooseUs />
      <DoctorsFAQ />
      <DoctorsCTA />
      <HospitalMap />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianJsonLd) }}
      />
    </>
  );
}
