import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  LuCalendarCheck as CalendarCheck,
  LuPhone as Phone,
  LuShieldCheck as ShieldCheck,
  LuMapPin as MapPin,
} from "react-icons/lu";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { hospitalInfo } from "@/data/hospital";

interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageHeroProps {
  title: string;
  description: string;
  badge?: string;
  breadcrumb?: BreadcrumbItem[];
  image: string;
  imageAlt: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  children?: ReactNode;
}

function HeroActionLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  const isExternal =
    href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");

  if (isExternal) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function PageHero({
  title,
  description,
  badge = "Sharma Children And Maternity Hospital",
  breadcrumb,
  image,
  imageAlt,
  primaryButtonText = "Book an Appointment",
  primaryButtonLink = "/contact#appointment-form",
  secondaryButtonText = `Call ${hospitalInfo.phone.display}`,
  secondaryButtonLink = hospitalInfo.phone.href,
  children,
}: PageHeroProps) {
  return (
    <section className="hero-curve hero-curve--home">
      {/* Subtle Floating Circles / Blobs */}
      <div aria-hidden="true" className="hero-blob hero-blob--1" />
      <div aria-hidden="true" className="hero-blob hero-blob--2" />
      <div aria-hidden="true" className="hero-blob hero-blob--3" />

      <div className="hero-fade-in relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumb && breadcrumb.length > 0 && (
          <div className="mb-4 flex justify-center lg:justify-start [&_a]:text-[#E8F4FD] [&_a:hover]:text-white [&_nav]:mb-0 [&_span]:text-white [&_svg]:text-[#E8F4FD]">
            <Breadcrumbs items={breadcrumb} />
          </div>
        )}

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Text Column */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{badge}</span>
            </span>

            <h1 className="text-hero-fluid mt-5 font-[family-name:var(--font-poppins)] font-bold tracking-tight text-white">
              {title}
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#E8F4FD] sm:text-lg lg:mx-0">
              {description}
            </p>

            {/* Primary & Secondary CTAs */}
            {(primaryButtonText || secondaryButtonText) && (
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                {primaryButtonText && primaryButtonLink && (
                  <HeroActionLink
                    href={primaryButtonLink}
                    className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0A6EBD] shadow-sm transition-all hover:bg-[#E8F4FD] hover:shadow-md active:scale-[0.99] sm:px-6 sm:text-base"
                  >
                    <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                    <span>{primaryButtonText}</span>
                  </HeroActionLink>
                )}

                {secondaryButtonText && secondaryButtonLink && (
                  <HeroActionLink
                    href={secondaryButtonLink}
                    className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-white/20 active:scale-[0.99] sm:px-6 sm:text-base"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{secondaryButtonText}</span>
                  </HeroActionLink>
                )}
              </div>
            )}

            {children}

            {/* Trust Supporting Strip */}
            <div className="mt-7 flex flex-col items-center justify-center gap-2 border-t border-white/20 pt-5 text-xs text-[#E8F4FD] sm:flex-row sm:gap-6 sm:text-sm lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <span>Opp. Dussehra Maidan, Rajapeth, Amravati</span>
              </span>
              <span className="hidden text-white/40 sm:inline">|</span>
              <span>OPD: {hospitalInfo.timings.listed} (Call to confirm)</span>
            </div>
          </div>

          {/* Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border-2 border-white/30 bg-white shadow-xl">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Clean Floating Info Card */}
              <div className="mt-4 rounded-2xl border border-[#E3EDF5] bg-white p-4 shadow-md sm:absolute sm:-bottom-5 sm:left-6 sm:right-6 sm:mt-0 sm:flex sm:items-center sm:justify-between sm:gap-4">
                <div>
                  <p className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#12304A]">
                    {hospitalInfo.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#536273]">
                    Obstetrics, Gynecology &amp; Child Healthcare • Amravati
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="mt-2 inline-flex shrink-0 items-center text-xs font-semibold text-[#0A6EBD] hover:underline sm:mt-0"
                >
                  Directions &amp; Contact &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved Bottom SVG Divider */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="hero-curve__svg"
        aria-hidden="true"
      >
        <path
          fill="#FFFFFF"
          d="M0,60 C360,140 1080,-20 1440,60 L1440,120 L0,120 Z"
        />
      </svg>
    </section>
  );
}
