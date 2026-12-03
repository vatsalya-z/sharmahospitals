import {
  LuStethoscope as Stethoscope,
  LuShieldCheck as ShieldCheck,
  LuHeartHandshake as HeartHandshake,
  LuUsers as Users,
  LuBaby as Baby,
  LuHeartPulse as HeartPulse,
} from "react-icons/lu";
import { doctorSpecialties } from "@/data/doctors";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MotionWrapper } from "@/components/common/MotionWrapper";

const iconMap = {
  Stethoscope,
  ShieldCheck,
  HeartHandshake,
  Users,
  Baby,
  HeartPulse,
};

const tintVariants = [
  "card-tint-blue",
  "card-tint-mint",
  "card-tint-lavender",
  "card-tint-peach",
];

export function SpecialtiesSection() {
  return (
    <section
      id="specialties"
      aria-labelledby="doctors-specialties-heading"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="doctors-specialties-heading"
          eyebrow="Clinical Focus"
          title="Healthcare Services and Specialties"
          subtitle="Verified maternity, gynecology, women's healthcare, and pediatric consultation services at Sharma Children And Maternity Hospital."
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {doctorSpecialties.map((specialty, idx) => {
            const Icon = iconMap[specialty.iconName];
            const tintClass = tintVariants[idx % tintVariants.length];
            return (
              <MotionWrapper key={specialty.title} delay={idx * 0.04}>
                <div
                  className={`card-interactive card-gradient-fill flex h-full flex-col rounded-2xl border border-[#E3EDF5] p-3.5 shadow-xs sm:p-6 ${tintClass}`}
                >
                  <span className="card-icon flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0A6EBD] shadow-xs sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  </span>
                  <h3 className="card-fill-title mt-3 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#12304A] transition-colors sm:mt-4 sm:text-lg">
                    {specialty.title}
                  </h3>
                  <p className="card-fill-text mt-1.5 text-xs leading-relaxed text-[#536273] transition-colors sm:mt-2 sm:text-sm">
                    {specialty.description}
                  </p>
                </div>
              </MotionWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
