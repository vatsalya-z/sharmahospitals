import Link from "next/link";
import {
  LuHeartHandshake as HeartHandshake,
  LuStethoscope as Stethoscope,
  LuShieldCheck as ShieldCheck,
  LuCalendarCheck as CalendarCheck,
  LuBaby as Baby,
  LuHeartPulse as HeartPulse,
  LuArrowRight as ArrowRight,
  LuCheck as Check,
} from "react-icons/lu";
import type { ServiceItem } from "@/types";

const iconMap = {
  HeartHandshake,
  Stethoscope,
  ShieldCheck,
  CalendarCheck,
  Baby,
  HeartPulse,
};

interface ServiceCardProps {
  service: ServiceItem;
}

const categoryTintMap: Record<string, string> = {
  Maternity: "card-tint-blue",
  Obstetrics: "card-tint-mint",
  Gynecology: "card-tint-lavender",
  Pediatric: "card-tint-peach",
};

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.iconName];
  const tintClass = categoryTintMap[service.category] ?? "card-tint-blue";

  return (
    <article
      className={`card-interactive card-gradient-fill group flex h-full cursor-pointer flex-col rounded-2xl border border-[#E3EDF5] p-6 shadow-sm ${tintClass}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="card-icon flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#0A6EBD] shadow-xs">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <span className="card-fill-badge rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-[#536273] transition-colors">
          {service.category}
        </span>
      </div>

      <h3 className="card-fill-title font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#12304A] transition-colors">
        {service.title}
      </h3>

      <p className="card-fill-text mt-2.5 text-sm leading-relaxed text-[#536273] transition-colors">
        {service.shortDescription}
      </p>

      <ul className="card-fill-divider mt-4 space-y-2 border-t border-[#E3EDF5] pt-4 text-xs text-[#536273] transition-colors">
        {service.details.map((detail) => (
          <li key={detail} className="card-fill-bullet flex items-start gap-2 transition-colors">
            <Check
              className="card-fill-link mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0A6EBD] transition-colors"
              aria-hidden="true"
            />
            <span>{detail}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <Link
          href={`/services/${service.slug}`}
          className="card-fill-link inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A6EBD] transition-colors"
        >
          <span>Read Full Details</span>
          <ArrowRight
            className="card-arrow h-4 w-4"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
