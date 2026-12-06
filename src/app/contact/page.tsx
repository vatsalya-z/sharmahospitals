import {
  LuPhoneCall as Phone,
  LuMapPin as MapPin,
  LuClock as Clock,
  LuExternalLink as ExternalLink,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ContactForm } from "@/components/common/ContactForm";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { contactFaqs } from "@/data/faqs";
import { hospitalInfo } from "@/data/hospital";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Us & Appointments | Sharma Children And Maternity Hospital, Amravati",
  description:
    "Contact Sharma Children And Maternity Hospital at Badnera Road, Opposite Dussehra Maidan, Rajapeth, Amravati. Call +91 72125 65747 or send an appointment enquiry.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolvedSearchParams = await searchParams;

  return (
    <>
      <PageHero
        badge="Get In Touch"
        title="We're Here to Help You"
        description="Get in touch with Sharma Children And Maternity Hospital for enquiries, directions and appointment assistance."
        breadcrumb={[{ name: "Contact Us", path: "/contact" }]}
        image="/images/hospital/hero-contact-reception.jpg"
        imageAlt="Hospital reception coordinator assisting a family with appointment booking at Sharma Children And Maternity Hospital"
        primaryButtonText="Send Appointment Enquiry"
        primaryButtonLink="#appointment-form"
        secondaryButtonText={`Call ${hospitalInfo.phone.display}`}
        secondaryButtonLink={hospitalInfo.phone.href}
      />

      <section className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Hospital Contact Details */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#E3EDF5] bg-[#F7FAFD] p-5 shadow-xs sm:p-6 lg:col-span-5">
              <div>
                <h2 className="font-[family-name:var(--font-poppins)] text-lg font-bold text-[#12304A] sm:text-xl">
                  {hospitalInfo.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#0A6EBD]">
                  Maternity, Gynecology &amp; Pediatric Care • Amravati
                </p>

                <div className="mt-6 space-y-6 text-sm text-[#536273]">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0A6EBD] shadow-2xs">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <p className="font-semibold text-[#12304A]">Address</p>
                      <p className="leading-relaxed">
                        {hospitalInfo.address.full}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0A6EBD] shadow-2xs">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <p className="font-semibold text-[#12304A]">
                        Phone Number
                      </p>
                      <a
                        href={hospitalInfo.phone.href}
                        className="inline-block font-semibold text-[#0A6EBD] hover:underline"
                      >
                        {hospitalInfo.phone.display}
                      </a>
                      <span className="block text-xs text-[#536273]">
                        Landline: {hospitalInfo.phone.landlineDisplay}
                      </span>
                      <span className="block text-xs text-[#536273]">
                        WhatsApp:{" "}
                        {hospitalInfo.whatsapp.href ? (
                          <a
                            href={hospitalInfo.whatsapp.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#128C7E] hover:underline"
                          >
                            {hospitalInfo.whatsapp.display}
                          </a>
                        ) : (
                          hospitalInfo.whatsapp.display
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0A6EBD] shadow-2xs">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <p className="font-semibold text-[#12304A]">
                        OPD Timings
                      </p>
                      <p>{hospitalInfo.timings.listed}</p>
                      <p className="text-xs leading-relaxed text-[#536273]">
                        {hospitalInfo.timings.note}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 space-y-1.5 rounded-2xl border border-[#E3EDF5] bg-white p-4 text-xs text-[#536273]">
                  <p className="font-semibold text-[#12304A]">
                    Consultation Departments
                  </p>
                  <p className="leading-relaxed">
                    Maternity Care, Obstetrics, Gynecology, Women&apos;s Health &amp;
                    Pediatric Care in Rajapeth, Amravati.
                  </p>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#E3EDF5] pt-5 sm:grid-cols-2">
                <a
                  href={hospitalInfo.phone.href}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#085A9C]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>

                {hospitalInfo.whatsapp.enabled && hospitalInfo.whatsapp.href && (
                  <a
                    href={hospitalInfo.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2.5 text-sm font-semibold text-[#128C7E] hover:bg-[#25D366]/20"
                  >
                    <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                )}

                <a
                  href={hospitalInfo.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#E3EDF5] bg-white px-4 py-2.5 text-sm font-semibold text-[#12304A] hover:border-[#0A6EBD] hover:text-[#0A6EBD] ${
                    hospitalInfo.whatsapp.enabled && hospitalInfo.whatsapp.href
                      ? "sm:col-span-2"
                      : ""
                  }`}
                >
                  <MapPin className="h-4 w-4 text-[#0A6EBD]" aria-hidden="true" />
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Appointment / Enquiry Form */}
            <div
              id="appointment-form"
              className="form-card flex scroll-mt-24 flex-col justify-center p-5 sm:p-6 lg:col-span-7"
            >
              <div className="form-blob" aria-hidden="true" />
              <h2 className="relative text-center font-[family-name:var(--font-poppins)] text-lg font-bold text-[#12304A] sm:text-xl lg:text-left">
                Send an Appointment or Consultation Enquiry
              </h2>
              <p className="relative mt-1.5 text-center text-xs text-[#536273] sm:text-sm lg:text-left">
                Fill in your details below. For urgent consultations or same-day
                OPD timing confirmation, calling{" "}
                <a
                  href={hospitalInfo.phone.href}
                  className="font-semibold text-[#0A6EBD] hover:underline"
                >
                  {hospitalInfo.phone.display}
                </a>{" "}
                is recommended.
              </p>

              <div className="relative mt-4">
                <ContactForm
                  defaultEnquiryType={resolvedSearchParams.service}
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Hospital Location Map Section */}
      <section
        id="hospital-map"
        aria-labelledby="contact-map-heading"
        className="bg-[#F7FAFD] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="contact-map-heading"
            eyebrow="Hospital Location"
            title="Visit Sharma Children And Maternity Hospital"
            subtitle={hospitalInfo.address.full}
          />

          <div className="overflow-hidden rounded-3xl border border-[#E3EDF5] bg-white shadow-sm">
            <iframe
              title="Sharma Children And Maternity Hospital Location Map"
              src={hospitalInfo.maps.embedUrl}
              className="h-72 w-full border-0 sm:h-96 lg:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="mt-7 flex justify-center">
            <a
              href={hospitalInfo.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-6 py-3 text-sm"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Open in Google Maps</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <FAQAccordion
        faqs={contactFaqs}
        title="Contact, Directions &amp; OPD FAQs"
        subtitle="Helpful details for reaching Sharma Children And Maternity Hospital in Amravati."
        eyebrow="Contact FAQ"
        sectionId="contact-faq"
        bgClassName="bg-white"
      />

      <RelatedPages currentPath="/contact" bgClassName="bg-[#F7FAFD]" />
    </>
  );
}
