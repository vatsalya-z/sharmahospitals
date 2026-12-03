import {
  LuMapPin as MapPin,
  LuPhoneCall as Phone,
  LuClock as Clock,
  LuExternalLink as ExternalLink,
} from "react-icons/lu";
import { hospitalInfo } from "@/data/hospital";
import { SectionHeading } from "@/components/common/SectionHeading";

export function ServiceMap() {
  return (
    <section
      id="visit-hospital"
      aria-labelledby="service-map-heading"
      className="bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="service-map-heading"
          eyebrow="Location & Directions"
          title="Visit Sharma Children And Maternity Hospital"
          subtitle="Conveniently situated in Rajapeth, Amravati for maternity, gynecology, and pediatric consultations."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between rounded-3xl border border-[#E3EDF5] bg-[#F7FAFD] p-6 shadow-xs sm:p-8 lg:col-span-5">
            <div className="space-y-4 text-sm text-[#536273]">
              <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A]">
                {hospitalInfo.name}
              </h3>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0A6EBD]" aria-hidden="true" />
                <p className="leading-relaxed">{hospitalInfo.address.full}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#0A6EBD]" aria-hidden="true" />
                <a
                  href={hospitalInfo.phone.href}
                  className="font-semibold text-[#0A6EBD] hover:underline"
                >
                  {hospitalInfo.phone.display}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0A6EBD]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#12304A]">
                    {hospitalInfo.timings.listed}
                  </p>
                  <p className="mt-1 text-xs">{hospitalInfo.timings.note}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[#E3EDF5] pt-5">
              <a
                href={hospitalInfo.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#085A9C]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#E3EDF5] bg-[#F7FAFD] shadow-sm lg:col-span-7">
            <iframe
              title="Sharma Children And Maternity Hospital Map Location"
              src={hospitalInfo.maps.embedUrl}
              className="h-72 w-full border-0 sm:h-80 lg:h-full lg:min-h-[340px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
