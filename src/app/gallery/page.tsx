import dynamic from "next/dynamic";
import { PageHero } from "@/components/common/PageHero";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { FinalCTA } from "@/components/home/FinalCTA";
import { galleryItems } from "@/data/gallery";
import { galleryFaqs } from "@/data/faqs";
import { hospitalInfo } from "@/data/hospital";
import { buildPageMetadata } from "@/lib/seo";

const GalleryClient = dynamic(
  () =>
    import("@/components/gallery/GalleryClient").then((m) => m.GalleryClient),
  {
    loading: () => (
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        <div className="skeleton-shimmer h-64 rounded-2xl" />
        <div className="skeleton-shimmer h-64 rounded-2xl" />
        <div className="skeleton-shimmer h-64 rounded-2xl" />
      </div>
    ),
  }
);

export const metadata = buildPageMetadata({
  title: "Hospital Gallery | Sharma Children And Maternity Hospital, Amravati",
  description:
    "View the hospital gallery for Sharma Children And Maternity Hospital in Rajapeth, Amravati, including exterior, interior, facilities, and medical environment.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        badge="Hospital Gallery"
        title="A Glimpse Into Our Hospital"
        description="Explore photographs showcasing Sharma Children And Maternity Hospital and its environment."
        breadcrumb={[{ name: "Gallery", path: "/gallery" }]}
        image="/images/hospital/hero-gallery-hospital.jpg"
        imageAlt="Bright, patient-friendly waiting lounge and interior of Sharma Children And Maternity Hospital in Amravati"
        primaryButtonText="Google Business Profile"
        primaryButtonLink={hospitalInfo.maps.googleBusinessProfileUrl}
        secondaryButtonText="Book an Appointment"
        secondaryButtonLink="/contact#appointment-form"
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryClient items={galleryItems} />
        </div>
      </section>

      <FAQAccordion
        faqs={galleryFaqs}
        title="Hospital Gallery FAQs"
        subtitle="Questions about our hospital facilities, authentic photos, and visiting in person."
        eyebrow="Gallery FAQ"
        sectionId="gallery-faq"
        bgClassName="bg-[#F7FAFD]"
      />

      <RelatedPages currentPath="/gallery" bgClassName="bg-white" />

      <FinalCTA />
    </>
  );
}
