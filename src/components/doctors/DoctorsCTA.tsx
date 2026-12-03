import Image from "next/image";
import Link from "next/link";
import {
  LuPhone as Phone,
  LuCalendarCheck as CalendarCheck,
  LuMapPin as MapPin,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { hospitalInfo } from "@/data/hospital";

export function DoctorsCTA() {
  return (
    <section
      aria-labelledby="doctors-cta-heading"
      className="relative flex min-h-[360px] items-center overflow-hidden py-12 text-white sm:min-h-[420px] sm:py-16 lg:min-h-[480px] lg:py-20"
    >
      <Image
        src="/images/hospital/cta-family-care.jpg"
        alt="Indian family in a calm healthcare consultation lounge"
        fill
        sizes="100vw"
        className="object-cover object-[center_25%]"
      />
      {/* Light subtle tint for white text readability without hiding the photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#12304A]/30"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border border-white/40 bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
          Book a Consultation
        </span>
        <h2
          id="doctors-cta-heading"
          className="text-section-fluid mt-3 font-[family-name:var(--font-poppins)] font-bold tracking-tight text-white drop-shadow-sm"
        >
          Looking for Medical Consultation?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white drop-shadow-xs sm:text-base">
          Contact Sharma Children And Maternity Hospital for appointment
          enquiries and healthcare information.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={hospitalInfo.phone.href}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#0A6EBD] shadow-sm transition-all hover:bg-[#E8F4FD] active:scale-[0.99]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <Link
            href="/contact#appointment-form"
            className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#085A9C] active:scale-[0.99]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book an Appointment</span>
          </Link>
          {hospitalInfo.whatsapp.enabled && hospitalInfo.whatsapp.href ? (
            <a
              href={hospitalInfo.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1ebe5d] active:scale-[0.99]"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          ) : (
            <Link
              href="/contact#appointment-form"
              className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1ebe5d] active:scale-[0.99]"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </Link>
          )}
          <a
            href={hospitalInfo.maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/15 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-all hover:bg-white/25 active:scale-[0.99]"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>Get Directions</span>
          </a>
        </div>
      </div>
    </section>
  );
}
