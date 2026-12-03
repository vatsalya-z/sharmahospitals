import Image from "next/image";
import Link from "next/link";
import {
  LuStethoscope as Stethoscope,
  LuCalendarCheck as CalendarCheck,
  LuPhone as Phone,
  LuCheck as Check,
} from "react-icons/lu";
import { associatedDoctors, hospitalInfo } from "@/data/hospital";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MotionWrapper } from "@/components/common/MotionWrapper";

export function DoctorSection() {
  return (
    <section
      id="doctor"
      aria-labelledby="doctor-heading"
      className="bg-[#E8F4FD]/60 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="doctor-heading"
          eyebrow="Medical Specialists"
          title="Doctors in Sharma Maternity &amp; Children Hospital"
          subtitle="Dedicated specialists in obstetrics, gynecology, pediatrics, and family healthcare in Rajapeth, Amravati."
        />

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          {associatedDoctors.map((doctor, index) => (
            <MotionWrapper
              key={doctor.name}
              direction={index % 2 === 0 ? "left" : "right"}
              delay={index * 120}
            >
              <article className="card-interactive flex h-full flex-col rounded-3xl border border-[#E3EDF5] bg-white p-6 shadow-sm sm:p-7">
                {/* Authentic Portrait or Dignified Medical Monogram */}
                <div className="flex items-center gap-4">
                  {doctor.image ? (
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#E3EDF5] bg-[#F7FAFD]">
                      <Image
                        src={doctor.image}
                        alt={doctor.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#E8F4FD] text-[#0A6EBD]">
                      <Stethoscope className="h-7 w-7" aria-hidden="true" />
                    </span>
                  )}

                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-[#E8F4FD] px-2.5 py-0.5 text-[11px] font-semibold text-[#0A6EBD]">
                      {doctor.specialty}
                    </span>
                    <h3 className="mt-1.5 font-[family-name:var(--font-poppins)] text-lg font-bold leading-snug text-[#12304A]">
                      {doctor.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#0A6EBD]">
                      {doctor.qualifications}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#536273]">
                  {doctor.bio}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#E3EDF5] pt-4 text-xs text-[#12304A]">
                  {doctor.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0A6EBD]"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-auto pt-4 text-[11px] text-[#536273]">
                  {doctor.consultationNote}
                </p>
              </article>
            </MotionWrapper>
          ))}
        </div>

        {/* Centered Section CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact#appointment-form"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#085A9C] hover:shadow active:scale-[0.99]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Consultation</span>
          </Link>
          <a
            href={hospitalInfo.phone.href}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#E3EDF5] bg-white px-6 py-3 text-sm font-semibold text-[#12304A] shadow-xs transition-all hover:border-[#0A6EBD] hover:text-[#0A6EBD] active:scale-[0.99]"
          >
            <Phone className="h-4 w-4 text-[#0A6EBD]" aria-hidden="true" />
            <span>Call {hospitalInfo.phone.display}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
