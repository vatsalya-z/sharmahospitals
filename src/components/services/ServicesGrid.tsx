import { medicalServices } from "@/data/services";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";

export function ServicesGrid() {
  return (
    <section
      id="services-list"
      aria-labelledby="services-grid-heading"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="services-grid-heading"
          eyebrow="Specialized Healthcare"
          title="Our Medical Services"
          subtitle="Sharma Children And Maternity Hospital in Rajapeth, Amravati focuses on maternity care, obstetrics, gynecology, women's healthcare, and pediatric consultations."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {medicalServices.map((service, index) => (
            <Reveal
              key={service.id}
              direction={index % 2 === 0 ? "left" : "right"}
              delay={(index % 4) * 80}
            >
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
