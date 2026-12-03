import { notFound } from "next/navigation";
import {
  medicalServices,
  getServiceBySlug,
  getRelatedServices,
} from "@/data/services";
import { ServiceDetailHero } from "@/components/services/ServiceDetailHero";
import { ServiceContent } from "@/components/services/ServiceContent";
import { StickyEnquiryForm } from "@/components/services/StickyEnquiryForm";
import { RelatedServices } from "@/components/services/RelatedServices";
import { ServiceMap } from "@/components/services/ServiceMap";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { buildPageMetadata } from "@/lib/seo";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return medicalServices.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found",
      description: "The requested medical service page could not be found.",
      path: `/services/${slug}`,
    });
  }

  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    image: service.image,
    keywords: service.seoKeywords,
  });
}

const ctaImageMap: Record<string, { src: string; alt: string }> = {
  "maternity-care": {
    src: "/images/hospital/cta-family-care.jpg",
    alt: "Expectant family in a calm maternity consultation lounge",
  },
  obstetrics: {
    src: "/images/blogs/pregnancy-nutrition.jpg",
    alt: "Balanced maternal nutrition and prenatal care guidance",
  },
  gynecology: {
    src: "/images/hospital/patient-focused-care.jpg",
    alt: "Compassionate women's healthcare consultation at the hospital",
  },
  "pregnancy-consultation": {
    src: "/images/hospital/hero-maternity-childcare.jpg",
    alt: "Mother and newborn receiving dedicated maternity support",
  },
  "womens-healthcare": {
    src: "/images/blogs/womens-health-concerns.jpg",
    alt: "Women's preventive health and wellness consultation",
  },
  "pediatric-care": {
    src: "/images/blogs/child-vaccination.jpg",
    alt: "Pediatric immunization and child wellness checkup",
  },
  "child-healthcare": {
    src: "/images/blogs/childhood-illnesses-care.jpg",
    alt: "Pediatrician caring for a child during a health checkup",
  },
  "newborn-care": {
    src: "/images/blogs/postpartum-care.jpg",
    alt: "Mother and newborn baby receiving gentle postnatal care",
  },
};

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = getRelatedServices(service.relatedSlugs);
  const ctaImage = ctaImageMap[service.slug];

  return (
    <>
      <ServiceDetailHero service={service} />

      {/* Two-Column Layout: 65–70% Content Left, Sticky Enquiry Form Right */}
      <section className="bg-[#F7FAFD] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <ServiceContent service={service} />
            </div>
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[100px] lg:self-start">
                <StickyEnquiryForm
                  serviceName={service.title}
                  serviceSlug={service.slug}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <RelatedServices services={related} />
      <ServiceMap />
      <ServiceFAQ faqs={service.faqs} serviceTitle={service.title} />
      <ServiceCTA image={ctaImage?.src} imageAlt={ctaImage?.alt} />
    </>
  );
}
