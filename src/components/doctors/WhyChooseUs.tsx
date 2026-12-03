import {
  LuHeartHandshake as HeartHandshake,
  LuShieldCheck as ShieldCheck,
  LuBaby as Baby,
  LuUsers as Users,
} from "react-icons/lu";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MotionWrapper } from "@/components/common/MotionWrapper";

const teamPillars = [
  {
    title: "Compassionate Healthcare",
    description:
      "Warm, respectful medical attention designed to help expecting mothers, women, and families feel comfortable.",
    icon: HeartHandshake,
  },
  {
    title: "Maternal Health Focus",
    description:
      "Dedicated support throughout pregnancy, antenatal checkups, gynecological care, and postpartum recovery.",
    icon: ShieldCheck,
  },
  {
    title: "Child Healthcare Focus",
    description:
      "Gentle pediatric consultations for newborns, infants, and growing children in a reassuring setting.",
    icon: Baby,
  },
  {
    title: "Patient-Centered Approach",
    description:
      "Clear communication, practical health guidance, and attentive follow-up tailored to each patient.",
    icon: Users,
  },
];

const tintVariants = [
  "card-tint-blue",
  "card-tint-mint",
  "card-tint-lavender",
  "card-tint-peach",
];

export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="doctors-why-heading"
      className="bg-[#F7FAFD] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="doctors-why-heading"
          eyebrow="Why Choose Our Medical Team"
          title="Care That Puts Patients First"
          subtitle="Focused clinical attention in Rajapeth, Amravati built around trust, clarity, and family comfort."
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {teamPillars.map((item, idx) => {
            const Icon = item.icon;
            const tintClass = tintVariants[idx % tintVariants.length];
            return (
              <MotionWrapper key={item.title} delay={idx * 0.04}>
                <div
                  className={`card-interactive card-gradient-fill flex h-full flex-col items-center rounded-2xl border border-[#E3EDF5] p-3.5 text-center shadow-xs sm:p-5 ${tintClass}`}
                >
                  <span className="card-icon flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#0A6EBD] shadow-xs">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="card-fill-title mt-4 font-[family-name:var(--font-poppins)] text-base font-semibold text-[#12304A] transition-colors">
                    {item.title}
                  </h3>
                  <p className="card-fill-text mt-2 text-xs leading-relaxed text-[#536273] transition-colors sm:text-sm">
                    {item.description}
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
