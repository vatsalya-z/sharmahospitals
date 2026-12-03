import Link from "next/link";
import {
  LuCircleCheckBig as CheckCircle2,
  LuCircleAlert as AlertCircle,
  LuArrowRight as ArrowRight,
} from "react-icons/lu";
import type { ServiceItem } from "@/types";
import { hospitalInfo } from "@/data/hospital";

interface ServiceContentProps {
  service: ServiceItem;
}

export function ServiceContent({ service }: ServiceContentProps) {
  return (
    <div className="space-y-8">
      {/* 1. Service Overview */}
      <section className="rounded-3xl border border-[#E3EDF5] bg-white p-6 shadow-xs sm:p-8">
        <h2 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A] sm:text-2xl">
          1. {service.title} Overview
        </h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#536273] sm:text-base">
          {service.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* 2. Understanding the Service */}
      <section className="rounded-3xl border border-[#E3EDF5] bg-[#F7FAFD] p-6 sm:p-8">
        <h2 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A] sm:text-2xl">
          2. Understanding {service.title}
        </h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#536273] sm:text-base">
          {service.understanding.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* 3. Importance of Consultation */}
      <section className="rounded-3xl border border-[#E3EDF5] bg-white p-6 shadow-xs sm:p-8">
        <h2 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A] sm:text-2xl">
          3. Importance of Medical Consultation
        </h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#536273] sm:text-base">
          {service.importanceOfConsultation.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* 4. Relevant Healthcare Guidance */}
      <section className="rounded-3xl border border-[#E3EDF5] bg-[#E8F4FD]/60 p-6 sm:p-8">
        <h2 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A] sm:text-2xl">
          4. Helpful Healthcare Guidance
        </h2>
        <ul className="mt-4 space-y-3 text-sm text-[#12304A] sm:text-base">
          {service.guidancePoints.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#0A6EBD]"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. When to Consult a Doctor */}
      <section className="rounded-3xl border border-[#E3EDF5] bg-white p-6 shadow-xs sm:p-8">
        <h2 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A] sm:text-2xl">
          5. When to Consult a Doctor
        </h2>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[#536273] sm:text-base">
          {service.whenToConsult.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {/* 6. What Patients Can Expect */}
      <section className="rounded-3xl border border-[#E3EDF5] bg-[#F7FAFD] p-6 sm:p-8">
        <h2 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A] sm:text-2xl">
          6. What Patients Can Expect
        </h2>
        <ul className="mt-4 space-y-3 text-sm text-[#12304A] sm:text-base">
          {service.whatToExpect.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#0A6EBD]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 7. Location & Helpful Internal Links */}
      <section className="rounded-3xl border border-[#E3EDF5] bg-white p-6 shadow-xs sm:p-8">
        <h2 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A] sm:text-2xl">
          Hospital Care in Rajapeth, Amravati
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#536273] sm:text-base">
          {hospitalInfo.name} is located at {hospitalInfo.address.full}. You can
          review our{" "}
          <Link href="/doctors" className="font-semibold text-[#0A6EBD] hover:underline">
            associated doctors directory
          </Link>
          , learn more{" "}
          <Link href="/about" className="font-semibold text-[#0A6EBD] hover:underline">
            about our hospital philosophy
          </Link>
          , read educational guides on our{" "}
          <Link href="/blog" className="font-semibold text-[#0A6EBD] hover:underline">
            health education blog
          </Link>
          , or visit our{" "}
          <Link href="/contact" className="font-semibold text-[#0A6EBD] hover:underline">
            contact and directions page
          </Link>
          .
        </p>

        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#E3EDF5] bg-[#E8F4FD]/60 p-4 text-xs leading-relaxed text-[#12304A] sm:text-sm">
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-[#0A6EBD]"
            aria-hidden="true"
          />
          <p>
            General Health Notice: Information on this page is for educational
            awareness only and does not replace an in-person medical
            consultation. Please call{" "}
            <a
              href={hospitalInfo.phone.href}
              className="font-semibold text-[#0A6EBD] hover:underline"
            >
              {hospitalInfo.phone.display}
            </a>{" "}
            for OPD confirmation.
          </p>
        </div>

        <div className="mt-5">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A6EBD] hover:underline"
          >
            <span>Explore All Medical Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
