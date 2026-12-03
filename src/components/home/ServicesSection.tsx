import Link from "next/link";
import {
  LuCalendarCheck as CalendarCheck,
} from "react-icons/lu";
import { medicalServices } from "@/data/services";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceCard } from "@/components/common/ServiceCard";
import { MotionWrapper } from "@/components/common/MotionWrapper";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="services-heading"
          eyebrow="Our Specialties"
          title="Maternity, Gynecology &amp; Pediatric Services"
          subtitle="Focused medical consultations and healthcare guidance tailored for women, expecting mothers, newborns, and children."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {medicalServices.map((service, index) => {
            const directions = ["left", "up", "right", "right", "up", "left"] as const;
            const direction = directions[index % directions.length];
            return (
              <MotionWrapper
                key={service.id}
                direction={direction}
                delay={(index % 3) * 120}
              >
                <ServiceCard service={service} />
              </MotionWrapper>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#085A9C] hover:shadow"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Explore All Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
