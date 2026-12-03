import Link from "next/link";
import {
  LuMapPin as MapPin,
  LuPhone as Phone,
  LuClock as Clock,
  LuCalendarCheck as CalendarCheck,
  LuExternalLink as ExternalLink,
} from "react-icons/lu";
import { hospitalInfo } from "@/data/hospital";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MotionWrapper } from "@/components/common/MotionWrapper";

export function LocationMapSection() {
  return (
    <section
      id="location-map"
      aria-labelledby="location-map-heading"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="location-map-heading"
          eyebrow="Visit Our Hospital"
          title="Location, Directions &amp; OPD Timings"
          subtitle="Conveniently located on Badnera Road, Opposite Dussehra Maidan, Behind SBI Bank, Nawathe Plot, Rajapeth, Amravati."
        />

        <MotionWrapper>
          <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Hospital Address & Quick CTA Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#E3EDF5] bg-[#F7FAFD] p-6 shadow-xs sm:p-8 lg:col-span-5">
              <div className="space-y-5">
                <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A]">
                  {hospitalInfo.name}
                </h3>

                <div className="space-y-4 text-sm text-[#536273]">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0A6EBD]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#12304A]">Address</p>
                      <p className="mt-0.5 leading-relaxed">
                        {hospitalInfo.address.full}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0A6EBD]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#12304A]">
                        Contact Number
                      </p>
                      <a
                        href={hospitalInfo.phone.href}
                        className="mt-0.5 inline-block font-semibold text-[#0A6EBD] hover:underline"
                      >
                        {hospitalInfo.phone.display}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0A6EBD]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#12304A]">
                        Listed OPD Hours
                      </p>
                      <p className="mt-0.5">{hospitalInfo.timings.listed}</p>
                      <p className="mt-1 text-xs text-[#536273]">
                        {hospitalInfo.timings.note}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E3EDF5] pt-5">
                <a
                  href={hospitalInfo.phone.href}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#085A9C] active:scale-[0.99]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={hospitalInfo.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#E3EDF5] bg-white px-4 py-2.5 text-sm font-semibold text-[#12304A] transition-all hover:border-[#0A6EBD] hover:text-[#0A6EBD] active:scale-[0.99]"
                >
                  <MapPin className="h-4 w-4 text-[#0A6EBD]" aria-hidden="true" />
                  <span>Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-3xl border border-[#E3EDF5] bg-[#F7FAFD] shadow-sm lg:col-span-7">
              <iframe
                title="Sharma Children And Maternity Hospital Google Map"
                src={hospitalInfo.maps.embedUrl}
                className="h-72 w-full border-0 sm:h-80 lg:h-full lg:min-h-[360px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </MotionWrapper>

        {/* Centered Section CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/contact#appointment-form"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#085A9C] hover:shadow active:scale-[0.99]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book an Appointment Online</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
