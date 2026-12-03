import type { ServiceItem } from "@/types";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";

interface RelatedServicesProps {
  services: ServiceItem[];
}

export function RelatedServices({ services }: RelatedServicesProps) {
  if (services.length === 0) return null;

  return (
    <section
      aria-labelledby="related-services-heading"
      className="bg-[#F7FAFD] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="related-services-heading"
          eyebrow="Related Specialties"
          title="Related Medical Services"
          subtitle="Explore complementary maternity, women's healthcare, and pediatric consultations."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const directions = ["left", "up", "right"] as const;
            return (
              <Reveal
                key={service.slug}
                direction={directions[idx % 3]}
                delay={idx * 100}
              >
                <ServiceCard service={service} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
