import {
  LuPhoneCall as Phone,
  LuMapPin as MapPin,
  LuClock as Clock,
  LuExternalLink as ExternalLink,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { PageHero } from "@/components/common/PageHero";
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
        image="/images/blogs/womens-health-concerns.jpg"
        imageAlt="Doctor consulting warmly with a patient at Sharma Children And Maternity Hospital"
        primaryButtonText="Send Appointment Enquiry"
        primaryButtonLink="#appointment-form"
        secondaryButtonText={`Call ${hospitalInfo.phone.display}`}
        secondaryButtonLink={hospitalInfo.phone.href}
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Hospital Contact Details & Map */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#E3EDF5] bg-[#F7FAFD] p-6 sm:p-8">
                <h2 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A]">
                  {hospitalInfo.name}
                </h2>

                <div className="mt-5 space-y-4 text-sm text-[#536273]">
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
                        Phone Number
                      </p>
                      <a
                        href={hospitalInfo.phone.href}
                        className="mt-0.5 inline-block font-semibold text-[#0A6EBD] hover:underline"
                      >
                        {hospitalInfo.phone.display}
                      </a>
                      <span className="block text-xs text-[#536273]">
                        Landline: {hospitalInfo.phone.landlineDisplay}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0A6EBD]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#12304A]">
                        OPD Timings
                      </p>
                      <p className="mt-0.5">{hospitalInfo.timings.listed}</p>
                      <p className="mt-1 text-xs text-[#536273]">
                        {hospitalInfo.timings.note}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={hospitalInfo.phone.href}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#085A9C]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Now ({hospitalInfo.phone.display})</span>
                  </a>

                  {hospitalInfo.whatsapp.enabled && hospitalInfo.whatsapp.href ? (
                    <a
                      href={hospitalInfo.whatsapp.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-2.5 text-sm font-semibold text-[#128C7E] hover:bg-[#25D366]/20"
                    >
                      <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  ) : (
                    <div
                      id="whatsapp-info"
                      className="flex items-start gap-2.5 rounded-xl border border-[#E3EDF5] bg-white px-4 py-3 text-xs text-[#536273]"
                    >
                      <FaWhatsapp
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]"
                        aria-hidden="true"
                      />
                      <span>
                        WhatsApp support will be activated once a verified
                        WhatsApp-enabled mobile number is configured. For
                        immediate assistance, please call{" "}
                        <a
                          href={hospitalInfo.phone.href}
                          className="font-semibold text-[#0A6EBD] hover:underline"
                        >
                          {hospitalInfo.phone.display}
                        </a>
                        .
                      </span>
                    </div>
                  )}

                  <a
                    href={hospitalInfo.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#E3EDF5] bg-white px-5 py-2.5 text-sm font-semibold text-[#12304A] hover:border-[#0A6EBD] hover:text-[#0A6EBD]"
                  >
                    <MapPin className="h-4 w-4 text-[#0A6EBD]" aria-hidden="true" />
                    <span>Get Directions on Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="overflow-hidden rounded-3xl border border-[#E3EDF5] bg-[#F7FAFD] shadow-xs">
                <iframe
                  title="Sharma Children And Maternity Hospital Location Map"
                  src={hospitalInfo.maps.embedUrl}
                  className="h-64 w-full border-0 sm:h-72"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Right Column: Appointment / Enquiry Form */}
            <div
              id="appointment-form"
              className="form-card scroll-mt-24 p-6 sm:p-8 lg:col-span-7"
            >
              <div className="form-blob" aria-hidden="true" />
              <h2 className="text-center font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A] sm:text-2xl">
                Send an Appointment or Consultation Enquiry
              </h2>
              <p className="mt-2 text-center text-sm text-[#536273]">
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

              <div className="mt-6">
                <ContactForm defaultEnquiryType={resolvedSearchParams.service} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQAccordion
        faqs={contactFaqs}
        title="Contact, Directions &amp; OPD FAQs"
        subtitle="Helpful details for reaching Sharma Children And Maternity Hospital in Amravati."
        eyebrow="Contact FAQ"
        sectionId="contact-faq"
        bgClassName="bg-[#F7FAFD]"
      />

      <RelatedPages currentPath="/contact" bgClassName="bg-white" />
    </>
  );
}
