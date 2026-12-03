import dynamic from "next/dynamic";
import { Hero } from "@/components/home/Hero";
import { TrustHighlights } from "@/components/home/TrustHighlights";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { DoctorSection } from "@/components/home/DoctorSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { BlogPreview } from "@/components/home/BlogPreview";
import { LocationMapSection } from "@/components/home/LocationMapSection";
import { HomeAppointmentSection } from "@/components/home/HomeAppointmentSection";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { FinalCTA } from "@/components/home/FinalCTA";
import { homeFaqs } from "@/data/faqs";
import { buildPageMetadata } from "@/lib/seo";

const Testimonials = dynamic(
  () => import("@/components/home/Testimonials").then((m) => m.Testimonials),
  {
    loading: () => (
      <section className="bg-[#E8F4FD]/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="skeleton-shimmer mx-auto h-64 w-full rounded-3xl" />
        </div>
      </section>
    ),
  }
);

export const metadata = buildPageMetadata({
  title:
    "Sharma Children And Maternity Hospital | Maternity & Pediatric Care in Amravati",
  description:
    "Sharma Children And Maternity Hospital in Rajapeth, Amravati offers dedicated maternity care, obstetrics, gynecology, women's healthcare, and pediatric care.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustHighlights />
      <AboutSection />
      <ServicesSection />
      <DoctorSection />
      <WhyChooseUs />
      <GalleryPreview />
      <BlogPreview />
      <Testimonials />
      <LocationMapSection />
      <HomeAppointmentSection />
      <FAQAccordion
        faqs={homeFaqs}
        title="Frequently Asked Questions"
        subtitle="Quick answers about Sharma Children And Maternity Hospital in Rajapeth, Amravati."
        eyebrow="Hospital FAQ"
        sectionId="home-faq"
        bgClassName="bg-white"
      />
      <FinalCTA />
    </>
  );
}
