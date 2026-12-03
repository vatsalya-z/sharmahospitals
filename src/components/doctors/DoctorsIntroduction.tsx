import {
  LuUsers as Users,
  LuHeartHandshake as HeartHandshake,
  LuStethoscope as Stethoscope,
  LuMessageSquareHeart as MessageSquareHeart,
} from "react-icons/lu";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MotionWrapper } from "@/components/common/MotionWrapper";

const introHighlights = [
  {
    title: "Patient-Focused Healthcare",
    description:
      "Every consultation centers on comfort, privacy, and attentive care tailored to individual needs.",
    icon: Users,
  },
  {
    title: "Maternal & Child Healthcare",
    description:
      "Dedicated medical guidance supporting expecting mothers, women, newborns, and growing children.",
    icon: HeartHandshake,
  },
  {
    title: "Professional Consultation",
    description:
      "Structured clinical evaluation for antenatal care, gynecological concerns, and routine child wellness.",
    icon: Stethoscope,
  },
  {
    title: "Compassionate Communication",
    description:
      "Clear, unhurried explanations so families feel informed and confident about their care.",
    icon: MessageSquareHeart,
  },
];

export function DoctorsIntroduction() {
  return (
    <section
      aria-labelledby="doctors-intro-heading"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="doctors-intro-heading"
          eyebrow="Our Medical Approach"
          title="Experienced Medical Care with a Compassionate Approach"
          subtitle="Qualified medical professionals play a vital role in guiding expecting mothers, supporting women's health, and nurturing children's well-being with trust and clarity."
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {introHighlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <MotionWrapper key={item.title} delay={idx * 0.04}>
                <div className="flex h-full flex-col items-center rounded-2xl border border-[#E3EDF5] bg-[#F7FAFD] p-3.5 text-center transition-colors hover:border-[#0A6EBD]/35 hover:bg-[#E8F4FD]/45 sm:p-5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#0A6EBD] shadow-xs">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3.5 font-[family-name:var(--font-poppins)] text-base font-semibold text-[#12304A]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#536273] sm:text-sm">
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
