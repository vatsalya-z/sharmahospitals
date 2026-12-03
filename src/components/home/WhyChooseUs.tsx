import {
  LuHeartHandshake as HeartHandshake,
  LuMapPin as MapPin,
  LuMessageSquareHeart as MessageSquareHeart,
  LuBookOpenCheck as BookOpenCheck,
  LuUserCheck as UserCheck,
} from "react-icons/lu";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MotionWrapper } from "@/components/common/MotionWrapper";

const reasons = [
  {
    title: "Dedicated Maternal & Child Healthcare",
    description:
      "Focused exclusively on maternity care, obstetrics, gynecology, women's health, and pediatrics.",
    icon: HeartHandshake,
  },
  {
    title: "Patient-Focused Approach",
    description:
      "Respectful consultations where expecting mothers and parents are heard without rush.",
    icon: UserCheck,
  },
  {
    title: "Convenient Location in Amravati",
    description:
      "Easily reachable on Badnera Road, Opposite Dussehra Maidan, Behind SBI Bank, Nawathe Plot, Rajapeth.",
    icon: MapPin,
  },
  {
    title: "Accessible Communication",
    description:
      "Direct telephone enquiry desk (+91 72125 65747) to confirm OPD timings and consultation details.",
    icon: MessageSquareHeart,
  },
  {
    title: "Practical Healthcare Guidance",
    description:
      "Clear educational support on antenatal checkups, nutrition, newborn care, and child wellness.",
    icon: BookOpenCheck,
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
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="why-choose-heading"
          eyebrow="Why Families Trust Us"
          title="Care Built Around Mothers, Children &amp; Families"
          subtitle="A calm, supportive medical environment in Rajapeth, Amravati designed for your comfort and peace of mind."
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            const tintClass = tintVariants[idx % tintVariants.length];
            return (
              <MotionWrapper key={item.title} delay={idx * 0.04}>
                <div
                  className={`card-interactive card-gradient-fill flex h-full flex-col rounded-2xl border border-[#E3EDF5] p-3.5 shadow-xs sm:p-6 ${tintClass}`}
                >
                  <span className="card-icon flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0A6EBD] shadow-xs sm:h-11 sm:w-11">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="card-fill-title mt-3 font-[family-name:var(--font-poppins)] text-sm font-semibold leading-snug text-[#12304A] transition-colors sm:mt-4 sm:text-base">
                    {item.title}
                  </h3>
                  <p className="card-fill-text mt-1.5 text-xs leading-relaxed text-[#536273] transition-colors sm:mt-2 sm:text-sm">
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
