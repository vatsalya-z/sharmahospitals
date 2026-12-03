import Image from "next/image";
import Link from "next/link";
import { LuArrowRight as ArrowRight } from "react-icons/lu";
import type { ServiceItem } from "@/types";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="card-interactive card-border-accent group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E3EDF5] bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A6EBD]"
    >
      <div className="card-img-wrap relative aspect-video w-full bg-[#E8F4FD]">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="inline-block w-fit rounded-full bg-[#E8F4FD] px-3 py-1 text-xs font-semibold text-[#0A6EBD]">
          {service.category}
        </span>

        <h3 className="mt-3 font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#12304A] group-hover:text-[#0A6EBD]">
          {service.title}
        </h3>

        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#536273]">
          {service.shortDescription}
        </p>

        <div className="mt-5 inline-flex items-center gap-1.5 border-t border-[#E3EDF5] pt-4 text-sm font-semibold text-[#0A6EBD]">
          <span>Read Full Details</span>
          <ArrowRight className="card-arrow h-4 w-4" aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}
