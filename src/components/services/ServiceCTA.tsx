import Image from "next/image";
import Link from "next/link";
import {
  LuPhoneCall as Phone,
  LuCalendarCheck as CalendarCheck,
  LuArrowRight as ArrowRight,
} from "react-icons/lu";
import { hospitalInfo } from "@/data/hospital";

interface ServiceCTAProps {
  image?: string;
  imageAlt?: string;
}

export function ServiceCTA({
  image = "/images/hospital/cta-family-care.jpg",
  imageAlt = "Indian family in a calm healthcare consultation lounge",
}: ServiceCTAProps) {
  return (
    <section
      aria-labelledby="service-cta-heading"
      className="relative flex min-h-[360px] items-center overflow-hidden py-12 text-white sm:min-h-[420px] sm:py-16 lg:min-h-[480px] lg:py-20"
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="100vw"
        className="object-cover object-[center_25%]"
      />
      {/* Solid dark navy overlay for high-contrast readability (no gradient) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#12304A]/45"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
          Patient Assistance
        </span>
        <h2
          id="service-cta-heading"
          className="text-section-fluid mt-3 font-[family-name:var(--font-poppins)] font-bold tracking-tight text-white"
        >
          Need More Information About Our Healthcare Services?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#E8F4FD] sm:text-base">
          Contact Sharma Children And Maternity Hospital for service-related
          enquiries and appointment assistance.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={hospitalInfo.phone.href}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#0A6EBD] shadow-sm transition-colors hover:bg-[#E8F4FD]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <Link
            href="/contact#appointment-form"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#085A9C]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book an Appointment</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/15 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/25"
          >
            <span>Explore Other Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
