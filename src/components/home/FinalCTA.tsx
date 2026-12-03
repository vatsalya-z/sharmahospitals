import Image from "next/image";
import Link from "next/link";
import {
  LuPhone as Phone,
  LuMapPin as MapPin,
  LuCalendarCheck as CalendarCheck,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { hospitalInfo } from "@/data/hospital";

interface FinalCTAProps {
  title?: string;
  subtitle?: string;
}

export function FinalCTA({
  title = "Your Family's Health Deserves Compassionate Care",
  subtitle = "Reach out to Sharma Children And Maternity Hospital in Rajapeth, Amravati to confirm OPD timings or enquire about a consultation.",
}: FinalCTAProps) {
  return (
    <section className="relative flex min-h-[360px] items-center overflow-hidden py-14 text-white sm:min-h-[420px] sm:py-16 lg:min-h-[480px] lg:py-20">
      <Image
        src="/images/hospital/cta-family-care-hospital.jpg"
        alt="Indian family in a calm maternity and child healthcare lounge at Sharma Children And Maternity Hospital"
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
        <h2 className="font-[family-name:var(--font-poppins)] text-2xl font-bold tracking-tight text-white drop-shadow-sm sm:text-3xl lg:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white drop-shadow-xs sm:text-base">
          {subtitle}
        </p>

        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-3 lg:grid-cols-4">
          <a
            href={hospitalInfo.phone.href}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-transparent bg-white px-4 py-3 text-sm font-semibold text-[#0A6EBD] shadow-sm transition-all hover:bg-[#E8F4FD] active:scale-[0.99]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={hospitalInfo.maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/40 bg-white/15 px-4 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-all hover:bg-white/25 active:scale-[0.99]"
          >
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Get Directions</span>
          </a>
          <Link
            href="/contact#appointment-form"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-transparent bg-[#0A6EBD] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#085A9C] active:scale-[0.99]"
          >
            <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Book Appointment</span>
          </Link>
          {hospitalInfo.whatsapp.enabled && hospitalInfo.whatsapp.href ? (
            <a
              href={hospitalInfo.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-transparent bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1ebe5d] active:scale-[0.99]"
            >
              <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          ) : (
            <Link
              href="/contact#appointment-form"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-transparent bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1ebe5d] active:scale-[0.99]"
            >
              <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
