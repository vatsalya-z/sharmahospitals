import Image from "next/image";
import {
  LuCalendarCheck as CalendarCheck,
  LuPhoneCall as Phone,
} from "react-icons/lu";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { hospitalInfo } from "@/data/hospital";
import type { ServiceItem } from "@/types";

interface ServiceDetailHeroProps {
  service: ServiceItem;
}

export function ServiceDetailHero({ service }: ServiceDetailHeroProps) {
  return (
    <section className="relative flex min-h-[420px] items-center overflow-hidden py-16 text-white sm:min-h-[500px] sm:py-24 lg:min-h-[580px] lg:py-28">
      {/* Unobstructed full-bleed service photograph */}
      <Image
        src={service.image}
        alt={service.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_20%]"
      />
      {/* Light subtle tint for white text contrast without hiding the photo */}
      <div aria-hidden="true" className="absolute inset-0 bg-[#12304A]/35" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-4 flex justify-center [&_a]:text-white/90 [&_a:hover]:text-white [&_nav]:mb-0 [&_ol]:justify-center [&_span]:text-white [&_svg]:text-white/90">
          <Breadcrumbs
            items={[
              { name: "Services", path: "/services" },
              { name: service.title, path: `/services/${service.slug}` },
            ]}
          />
        </div>

        <span className="inline-block rounded-full border border-white/40 bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
          {service.category} Care • Amravati
        </span>

        <h1 className="text-hero-fluid mt-3 font-[family-name:var(--font-poppins)] font-bold tracking-tight text-white drop-shadow-sm">
          {service.title}
        </h1>

        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-white drop-shadow-xs sm:text-lg">
          {service.heroDescription}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#service-enquiry-form"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#085A9C] sm:text-base"
          >
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            <span>Book an Appointment</span>
          </a>
          <a
            href={hospitalInfo.phone.href}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#12304A] shadow-md transition-colors hover:bg-[#E8F4FD] sm:text-base"
          >
            <Phone className="h-4 w-4 text-[#0A6EBD]" aria-hidden="true" />
            <span>Call Hospital</span>
          </a>
        </div>

        <p className="mt-5 text-xs font-medium text-white/95 drop-shadow-xs">
          {hospitalInfo.name} • {hospitalInfo.timings.listed} (Call to confirm)
        </p>
      </div>
    </section>
  );
}
