import { doctorsList } from "@/data/doctors";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MotionWrapper } from "@/components/common/MotionWrapper";
import { DoctorCard } from "@/components/doctors/DoctorCard";

export function DoctorsGrid() {
  return (
    <section
      id="medical-professionals"
      aria-labelledby="doctors-grid-heading"
      className="bg-[#F7FAFD] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="doctors-grid-heading"
          eyebrow="Medical Directory"
          title="Meet Our Medical Professionals"
          subtitle="Learn more about the doctors associated with our hospital."
        />

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          {doctorsList.map((doctor, index) => (
            <MotionWrapper key={doctor.name} delay={index * 0.05}>
              <DoctorCard doctor={doctor} />
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
