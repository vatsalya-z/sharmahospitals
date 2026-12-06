import {
  LuMapPin as MapPin,
  LuPhoneCall as Phone,
  LuClock as Clock,
  LuExternalLink as ExternalLink,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { hospitalInfo } from "@/data/hospital";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ContactForm } from "@/components/common/ContactForm";
import { MotionWrapper } from "@/components/common/MotionWrapper";

export function HomeAppointmentSection() {
  return (
    <section
      id="home-appointment"
      aria-labelledby="home-appointment-heading"
      className="bg-[#F7FAFD] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="home-appointment-heading"
          eyebrow="Appointment & Enquiry"
          title="Book an Appointment or Send an Enquiry"
          subtitle="Connect with Sharma Children And Maternity Hospital in Rajapeth, Amravati for consultation enquiries and OPD timing confirmation."
        />

        <MotionWrapper>
          <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Div: Hospital Address, Phone, Timings & WhatsApp */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#E3EDF5] bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
              <div>
                <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A]">
                  {hospitalInfo.name}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#0A6EBD]">
                  Maternity, Gynecology &amp; Pediatric Care • Amravati
                </p>

                <div className="mt-6 space-y-5 text-sm text-[#536273]">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F4FD] text-[#0A6EBD]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#12304A]">Hospital Address</p>
                      <p className="mt-1 leading-relaxed">
                        {hospitalInfo.address.full}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F4FD] text-[#0A6EBD]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#12304A]">Phone Number</p>
                      <a
                        href={hospitalInfo.phone.href}
                        className="mt-1 inline-block font-semibold text-[#0A6EBD] hover:underline"
                      >
                        {hospitalInfo.phone.display}
                      </a>
                      <p className="text-xs text-[#536273]">
                        Landline: {hospitalInfo.phone.landlineDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F4FD] text-[#0A6EBD]">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#12304A]">OPD Timings</p>
                      <p className="mt-1">{hospitalInfo.timings.listed}</p>
                      <p className="mt-0.5 text-xs text-[#536273]">
                        {hospitalInfo.timings.note}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                      <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#12304A]">
                        WhatsApp Enquiry
                      </p>
                      {hospitalInfo.whatsapp.enabled &&
                      hospitalInfo.whatsapp.href ? (
                        <a
                          href={hospitalInfo.whatsapp.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1.5 font-semibold text-[#0A6EBD] hover:underline"
                        >
                          <span>Chat on WhatsApp ({hospitalInfo.whatsapp.display})</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="mt-1 text-xs leading-relaxed text-[#536273]">
                          WhatsApp link activates once a verified hospital
                          WhatsApp mobile number is configured. For immediate
                          help, call{" "}
                          <a
                            href={hospitalInfo.phone.href}
                            className="font-semibold text-[#0A6EBD] hover:underline"
                          >
                            {hospitalInfo.phone.display}
                          </a>
                          .
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap gap-3 border-t border-[#E3EDF5] pt-6">
                <a
                  href={hospitalInfo.phone.href}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#085A9C]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={hospitalInfo.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#E3EDF5] bg-[#F7FAFD] px-4 py-2.5 text-sm font-semibold text-[#12304A] transition-all hover:border-[#0A6EBD] hover:text-[#0A6EBD]"
                >
                  <MapPin className="h-4 w-4 text-[#0A6EBD]" aria-hidden="true" />
                  <span>Directions</span>
                </a>
              </div>
            </div>

            {/* Right Div: Appointment & Enquiry Form */}
            <div className="form-card p-6 sm:p-8 lg:col-span-7">
              <div className="form-blob" aria-hidden="true" />
              <h3 className="relative text-center font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A] lg:text-left">
                Send Consultation Details
              </h3>
              <p className="relative mt-1.5 text-center text-sm text-[#536273] lg:text-left">
                Fill in your details below to send your appointment or enquiry
                information.
              </p>

              <div className="relative mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
