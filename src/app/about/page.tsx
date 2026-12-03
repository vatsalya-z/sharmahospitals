import Link from "next/link";
import {
  LuHeartHandshake as HeartHandshake,
  LuBaby as Baby,
  LuShieldCheck as ShieldCheck,
  LuUsers as Users,
  LuStethoscope as Stethoscope,
  LuCalendarCheck as CalendarCheck,
  LuPhone as Phone,
  LuCheck as Check,
} from "react-icons/lu";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { GallerySlotCard } from "@/components/common/GallerySlotCard";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { FinalCTA } from "@/components/home/FinalCTA";
import { aboutFaqs } from "@/data/faqs";
import { galleryItems } from "@/data/gallery";
import { associatedDoctors, hospitalInfo } from "@/data/hospital";
import { buildPageMetadata, getPhysicianJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us | Sharma Children And Maternity Hospital, Amravati",
  description:
    "Learn about Sharma Children And Maternity Hospital in Rajapeth, Amravati, our maternal and pediatric healthcare philosophy, and Dr. Pranjal Rajesh Sharma.",
  path: "/about",
});

const philosophyPillars = [
  {
    title: "Respectful Communication",
    description:
      "Every expecting mother and parent deserves clear, unhurried explanations about health conditions, screenings, and care plans.",
    icon: Users,
  },
  {
    title: "Maternal & Women's Safety",
    description:
      "Prioritizing careful antenatal follow-ups, hygiene, and evidence-based obstetrics and gynecology practices.",
    icon: ShieldCheck,
  },
  {
    title: "Gentle Pediatric Attention",
    description:
      "Creating a calm, reassuring experience for newborns, infants, and children during every consultation.",
    icon: Baby,
  },
];

export default function AboutPage() {
  const physicianJsonLd = getPhysicianJsonLd();

  return (
    <>
      {/* 1. About Hospital Hero */}
      <PageHero
        badge="About Our Hospital"
        title="About Sharma Children And Maternity Hospital"
        description="Learn more about our commitment to compassionate maternity, women's healthcare and pediatric care."
        breadcrumb={[{ name: "About Us", path: "/about" }]}
        image="/images/hospital/hero-about-hospital.jpg"
        imageAlt="Doctor and nurse warmly welcoming an expecting mother and child at Sharma Children And Maternity Hospital"
      />

      {/* 2. Hospital Introduction */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Who We Are"
            title="Dedicated to Family-Centered Maternal &amp; Child Care"
            subtitle="Conveniently located on Badnera Road, Opposite Dussehra Maidan, Behind SBI Bank, Nawathe Plot, Rajapeth, Amravati."
          />
          <div className="rounded-3xl border border-[#E3EDF5] bg-[#F7FAFD] p-6 text-sm leading-relaxed text-[#536273] sm:p-8 sm:text-base">
            <p>
              At {hospitalInfo.name}, we understand that pregnancy, childbirth,
              women&apos;s health, and early childhood care are deeply personal
              journeys for every family. Our hospital brings together focused
              clinical attention in obstetrics, gynecology, and pediatrics under
              one roof in Rajapeth, Amravati.
            </p>
            <p className="mt-4">
              Whether you are visiting for your first antenatal consultation,
              seeking guidance for a gynecological concern, or bringing your
              child for a routine pediatric checkup, our goal is to offer calm,
              dependable, and patient-friendly care.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Our Healthcare Philosophy */}
      <section className="bg-[#F7FAFD] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Guided by Trust, Clarity &amp; Compassion"
            subtitle="Every consultation is built on attentive listening and medically responsible guidance."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {philosophyPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#E3EDF5] bg-white p-6 shadow-xs"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F4FD] text-[#0A6EBD]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#12304A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#536273]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 & 5. Maternal Healthcare & Child Healthcare Focus */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Clinical Focus"
            title="Specialized Care for Two Vital Journeys"
            subtitle="Supporting women's health through motherhood and nurturing children's well-being as they grow."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            {/* 4. Maternal Healthcare */}
            <div className="rounded-3xl border border-[#E3EDF5] bg-[#E8F4FD]/50 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A6EBD] text-white">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A]">
                  Our Focus on Maternal Healthcare
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#536273] sm:text-base">
                From pre-conception counseling and regular antenatal checkups to
                gynecological consultations and postpartum recovery guidance, we
                support mothers and women with attentive medical care.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#12304A]">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0A6EBD]" aria-hidden="true" />
                  <span>Structured pregnancy monitoring across all trimesters</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0A6EBD]" aria-hidden="true" />
                  <span>Obstetrics and gynecological consultations for women</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0A6EBD]" aria-hidden="true" />
                  <span>Postpartum recovery and maternal nutrition guidance</span>
                </li>
              </ul>
            </div>

            {/* 5. Child Healthcare */}
            <div className="rounded-3xl border border-[#E3EDF5] bg-[#F7FAFD] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A6EBD] text-white">
                  <Baby className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A]">
                  Our Focus on Child Healthcare
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#536273] sm:text-base">
                Children require gentle clinical care and parents need clear,
                reassuring answers. Our pediatric consultations cover newborn
                care, routine wellness visits, and common childhood illnesses.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#12304A]">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0A6EBD]" aria-hidden="true" />
                  <span>Newborn wellness checks and growth monitoring</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0A6EBD]" aria-hidden="true" />
                  <span>Child health consultations for seasonal &amp; common illnesses</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0A6EBD]" aria-hidden="true" />
                  <span>Immunization awareness and parent counseling</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Associated Doctor Profiles */}
      <section className="bg-[#E8F4FD]/60 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Medical Team"
            title="Doctors in Sharma Maternity &amp; Children Hospital"
            subtitle="Verified medical specialists associated with Sharma Children And Maternity Hospital, Rajapeth, Amravati."
          />

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            {associatedDoctors.map((doc) => (
              <article
                key={doc.name}
                className="flex h-full flex-col rounded-3xl border border-[#E3EDF5] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border border-[#E3EDF5] bg-[#E8F4FD] text-center">
                    <Stethoscope className="h-7 w-7 text-[#0A6EBD]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-[#E8F4FD] px-2.5 py-0.5 text-[11px] font-semibold text-[#0A6EBD]">
                      {doc.specialty}
                    </span>
                    <h3 className="mt-1.5 font-[family-name:var(--font-poppins)] text-lg font-bold text-[#12304A]">
                      {doc.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#0A6EBD]">
                      {doc.qualifications}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#536273]">
                  {doc.bio}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#E3EDF5] pt-4 text-xs text-[#12304A]">
                  {doc.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0A6EBD]" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-auto pt-4 text-[11px] text-[#536273]">
                  {doc.consultationNote}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact#appointment-form"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#085A9C]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Enquire for Appointment</span>
            </Link>
            <a
              href={hospitalInfo.phone.href}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#E3EDF5] bg-white px-6 py-3 text-sm font-semibold text-[#12304A] hover:border-[#0A6EBD]"
            >
              <Phone className="h-4 w-4 text-[#0A6EBD]" aria-hidden="true" />
              <span>{hospitalInfo.phone.display}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 7. Patient-Centered Approach & 8. Hospital Images */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Hospital Environment"
            title="A Patient-Centered Space in Rajapeth"
            subtitle="Designed for calm waiting, private consultations, and family convenience."
          />

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {galleryItems.slice(0, 3).map((item) => (
              <GallerySlotCard key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/gallery"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#0A6EBD] bg-white px-6 py-3 text-sm font-semibold text-[#0A6EBD] transition-colors hover:bg-[#E8F4FD]"
            >
              Explore Full Hospital Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* 9. About FAQ */}
      <FAQAccordion
        faqs={aboutFaqs}
        title="About Us &amp; Doctor FAQs"
        subtitle="Common questions regarding our hospital, specialties, and consultations."
        eyebrow="About FAQ"
        sectionId="about-faq"
        bgClassName="bg-[#F7FAFD]"
      />

      <RelatedPages currentPath="/about" bgClassName="bg-white" />

      {/* 10. Contact CTA */}
      <FinalCTA />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianJsonLd) }}
      />
    </>
  );
}
