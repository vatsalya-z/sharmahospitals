import { PageHero } from "@/components/common/PageHero";

export function DoctorsHero() {
  return (
    <PageHero
      badge="Medical Professionals • Amravati"
      title="Meet Our Doctors"
      description="Get to know the medical professionals associated with Sharma Children And Maternity Hospital, committed to supporting maternal health, women's healthcare and children's well-being."
      breadcrumb={[{ name: "Doctors", path: "/doctors" }]}
      image="/images/hospital/hero-doctors-consultation.jpg"
      imageAlt="Medical specialists discussing patient care at Sharma Children And Maternity Hospital in Amravati"
      primaryButtonText="Book an Appointment"
      primaryButtonLink="/contact#appointment-form"
      secondaryButtonText="Contact Hospital"
      secondaryButtonLink="/contact"
    />
  );
}
