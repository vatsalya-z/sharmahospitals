import {
  LuBaby as Baby,
  LuHeartHandshake as HeartHandshake,
  LuShieldCheck as ShieldCheck,
  LuUsers as Users,
} from "react-icons/lu";

const highlights = [
  {
    title: "Maternity Care",
    description:
      "Attentive support for expecting mothers from early antenatal checkups through delivery guidance and postnatal recovery.",
    icon: HeartHandshake,
  },
  {
    title: "Women's Healthcare",
    description:
      "Respectful, private consultations for obstetrics, gynecological concerns, and preventive women's health.",
    icon: ShieldCheck,
  },
  {
    title: "Child Healthcare",
    description:
      "Gentle pediatric consultations for newborns, infants, and growing children in a reassuring environment.",
    icon: Baby,
  },
  {
    title: "Patient-Centered Care",
    description:
      "Clear doctor-patient communication, honest guidance, and family-friendly attention at every visit.",
    icon: Users,
  },
];

const tintVariants = [
  "card-tint-blue",
  "card-tint-mint",
  "card-tint-lavender",
  "card-tint-peach",
];

export function TrustHighlights() {
  return (
    <section
      aria-label="Core healthcare focus areas"
      className="border-y border-[#E3EDF5] bg-white py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            const tintClass = tintVariants[idx % tintVariants.length];
            return (
              <div
                key={item.title}
                className={`card-interactive card-gradient-fill flex h-full flex-col items-center rounded-2xl border border-[#E3EDF5] p-4 text-center shadow-xs sm:p-5 ${tintClass}`}
              >
                <span className="card-icon flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0A6EBD] shadow-xs sm:h-12 sm:w-12">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </span>
                <h2 className="card-fill-title mt-3 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#12304A] transition-colors sm:mt-3.5 sm:text-base">
                  {item.title}
                </h2>
                <p className="card-fill-text mt-1.5 text-xs leading-relaxed text-[#536273] transition-colors sm:text-sm">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
