import Image from "next/image";
import Link from "next/link";
import {
  LuCircleCheckBig as CheckCircle2,
  LuArrowRight as ArrowRight,
} from "react-icons/lu";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { hospitalInfo } from "@/data/hospital";

const philosophyPoints = [
  "Dedicated focus on maternal safety, women's wellness, and child health",
  "Clear, unhurried communication so mothers and parents feel informed",
  "Accessible Rajapeth, Badnera Road location in Amravati",
  "Respectful, family-friendly clinical environment",
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-home-heading"
      className="bg-[#F7FAFD] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="about-home-heading"
          eyebrow="About Our Hospital"
          title="Trusted Maternal & Child Healthcare in Amravati"
          subtitle="Serving families across Rajapeth and Amravati with compassionate obstetrics, gynecology, and pediatric care."
        />

        <div className="grid items-center gap-8 rounded-3xl border border-[#E3EDF5] bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
            <Reveal direction="left" className="lg:col-span-5">
              <div className="card-img-wrap relative aspect-[4/3] w-full rounded-2xl border border-[#E3EDF5] bg-[#E8F4FD] shadow-xs">
                <Image
                  src="/images/hospital/patient-focused-care.jpg"
                  alt="Indian mother with her children during a warm consultation at Sharma Children And Maternity Hospital"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-2.5 text-center text-xs text-[#536273]">
                {hospitalInfo.name} • Rajapeth, Amravati
              </p>
            </Reveal>

            <Reveal direction="right" delay={120} className="lg:col-span-7">
              <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A] sm:text-2xl">
                Patient-Focused Care for Every Stage of Motherhood &amp; Childhood
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#536273] sm:text-base">
                Sharma Children And Maternity Hospital is dedicated to supporting
                women, expecting mothers, newborns, and children in Amravati. We
                believe medical care works best when clinical attentiveness is
                paired with warmth, patience, and clear guidance for the entire
                family.
              </p>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {philosophyPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[#12304A]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0A6EBD]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

        <div className="mt-8 text-center">
          <Link
            href="/about"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#085A9C] hover:shadow"
          >
            <span>Learn More About Us</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
