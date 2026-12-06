import Image from "next/image";
import Link from "next/link";
import {
  LuPhone as Phone,
  LuMapPin as MapPin,
  LuClock as Clock,
  LuExternalLink as ExternalLink,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { hospitalInfo } from "@/data/hospital";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E3EDF5] bg-[#12304A] pb-24 text-white lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Address */}
          <div className="space-y-4 text-center md:text-left lg:col-span-1">
            <Link
              href="/"
              className="inline-flex flex-col items-center gap-2.5 md:flex-row"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-0.5 shadow-xs">
                <Image
                  src="/images/Sharma Hospital Baby Care Logo.png"
                  alt="Sharma Children And Maternity Hospital Logo"
                  width={44}
                  height={44}
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <span className="block font-[family-name:var(--font-poppins)] text-base font-bold text-white">
                  {hospitalInfo.name}
                </span>
                <span className="block text-xs text-[#E8F4FD]">
                  Amravati, Maharashtra
                </span>
              </div>
            </Link>
            <p className="mx-auto max-w-sm text-sm leading-relaxed text-[#E8F4FD]/85 md:mx-0">
              Dedicated maternity, obstetrics, gynecology, women&apos;s healthcare,
              and pediatric care for families in Amravati.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#E8F4FD]/85 md:block md:space-y-2.5">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="transition-colors hover:text-white">
                  Doctors
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-white">
                  Medical Services
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-white">
                  Health Blog
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition-colors hover:text-white">
                  Hospital Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact &amp; Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Medical Specialties */}
          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-sm font-semibold uppercase tracking-wider text-white">
              Medical Specialties
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#E8F4FD]/85 sm:grid-cols-1">
              {hospitalInfo.specialties.map((specialty) => (
                <li key={specialty}>
                  <Link href="/#services" className="transition-colors hover:text-white">
                    {specialty}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Directions & Connect */}
          <div className="space-y-4">
            <h2 className="font-[family-name:var(--font-poppins)] text-sm font-semibold uppercase tracking-wider text-white">
              Visit &amp; Directions
            </h2>
            <div className="space-y-2.5 text-sm text-[#E8F4FD]/90">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8F4FD]" aria-hidden="true" />
                <span>{hospitalInfo.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E8F4FD]" aria-hidden="true" />
                <a
                  href={hospitalInfo.phone.href}
                  className="font-semibold text-white hover:underline"
                >
                  {hospitalInfo.phone.display}
                </a>
              </p>
              {hospitalInfo.whatsapp.href && (
                <p className="flex items-center gap-2.5">
                  <FaWhatsapp className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                  <a
                    href={hospitalInfo.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-white hover:underline"
                  >
                    {hospitalInfo.whatsapp.display}
                  </a>
                </p>
              )}
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E8F4FD]" aria-hidden="true" />
                <span>
                  {hospitalInfo.timings.listed}{" "}
                  <span className="block text-xs text-[#E8F4FD]/75">
                    (Call to confirm OPD timings)
                  </span>
                </span>
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <a
                href={hospitalInfo.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#085A9C]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Google Maps Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-center text-xs text-[#E8F4FD]/75 sm:flex-row sm:text-left">
          <p>
            &copy; {currentYear} {hospitalInfo.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white hover:underline">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white hover:underline">
              Contact Desk
            </Link>
          </div>
        </div>

        <div className="mt-6 border-t border-white/10 pt-5 text-center text-xs text-[#E8F4FD]/75">
          <p>
            Design And Developed By -{" "}
            <a
              href="https://www.zoomdigital.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white transition-colors hover:text-[#E8F4FD] hover:underline"
            >
              Zoom Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
