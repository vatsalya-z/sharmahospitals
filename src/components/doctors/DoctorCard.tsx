import Image from "next/image";
import Link from "next/link";
import {
  LuStethoscope as Stethoscope,
  LuCalendarCheck as CalendarCheck,
  LuCheck as Check,
  LuClock as Clock,
} from "react-icons/lu";
import type { DoctorProfile } from "@/types";

interface DoctorCardProps {
  doctor: DoctorProfile;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  return (
    <article className="card-interactive card-border-accent flex h-full flex-col rounded-3xl border border-[#E3EDF5] bg-white p-6 shadow-sm sm:p-7">
      {/* Doctor Photograph or Neutral Professional Placeholder */}
      <div className="flex items-center gap-4">
        {doctor.image ? (
          <div className="card-img-wrap relative h-20 w-20 shrink-0 rounded-2xl border border-[#E3EDF5] bg-[#F7FAFD]">
            <Image
              src={doctor.image}
              alt={doctor.name}
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#E3EDF5] bg-[#E8F4FD] text-[#0A6EBD]"
          >
            <Stethoscope className="h-8 w-8" />
          </div>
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

      {/* Short Biography */}
      <p className="mt-4 text-sm leading-relaxed text-[#536273]">
        {doctor.bio}
      </p>

      {/* Focus Areas */}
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

      {/* Consultation Note */}
      <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#F7FAFD] px-3.5 py-2.5 text-xs text-[#536273]">
        <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0A6EBD]" aria-hidden="true" />
        <span>{doctor.consultationNote}</span>
      </div>

      {/* Book Appointment Button */}
      <div className="mt-auto pt-5">
        <Link
          href={`/contact?service=${encodeURIComponent(doctor.specialty)}#appointment-form`}
          className="btn-primary w-full cursor-pointer px-5 py-2.5 text-sm"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span>Book Appointment</span>
        </Link>
      </div>
    </article>
  );
}
