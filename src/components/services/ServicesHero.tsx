import Image from "next/image";
import Link from "next/link";
import {
  LuCalendarCheck as CalendarCheck,
  LuPhoneCall as Phone,
  LuShieldCheck as ShieldCheck,
  LuMapPin as MapPin,
} from "react-icons/lu";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { hospitalInfo } from "@/data/hospital";

export function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-[#0A6EBD] py-12 text-white sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex justify-center lg:justify-start [&_a]:text-[#E8F4FD] [&_a:hover]:text-white [&_nav]:mb-0 [&_span]:text-white [&_svg]:text-[#E8F4FD]">
          <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="text-center lg:col-span-6 lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Maternity, Gynecology &amp; Pediatric Services</span>
            </span>

            <h1 className="text-hero-fluid mt-5 font-[family-name:var(--font-poppins)] font-bold tracking-tight text-white">
              Healthcare Services for Mothers and Children
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#E8F4FD] sm:text-lg lg:mx-0">
              Discover compassionate maternity, women&apos;s healthcare and
              pediatric services at Sharma Children And Maternity Hospital.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                href="/contact#appointment-form"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#0A6EBD] shadow-sm transition-colors hover:bg-[#E8F4FD] sm:text-base"
              >
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                <span>Book an Appointment</span>
              </Link>
              <a
                href={hospitalInfo.phone.href}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/35 bg-[#12304A] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0d2438] sm:text-base"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {hospitalInfo.phone.display}</span>
              </a>
            </div>

            <div className="mt-7 flex flex-col items-center justify-center gap-2 border-t border-white/20 pt-5 text-xs text-[#E8F4FD] sm:flex-row sm:gap-6 sm:text-sm lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <span>Opp. Dussehra Maidan, Rajapeth, Amravati</span>
              </span>
              <span className="hidden text-white/40 sm:inline">|</span>
              <span>OPD: {hospitalInfo.timings.listed}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border-2 border-white/30 bg-white shadow-xl">
              <Image
                src="/images/hospital/hero-services-care.jpg"
                alt="Obstetrician consulting with an expecting mother in a modern maternity and newborn care suite"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
