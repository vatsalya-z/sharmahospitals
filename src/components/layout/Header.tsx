"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LuCalendarCheck as CalendarCheck,
} from "react-icons/lu";
import { hospitalInfo } from "@/data/hospital";
import { MobileNavigation } from "@/components/layout/MobileNavigation";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Doctors", href: "/doctors" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E3EDF5] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Logo & Hospital Name */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A6EBD]"
          aria-label={hospitalInfo.name}
        >
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E3EDF5] bg-white shadow-xs">
            <Image
              src="/images/Sharma Hospital Baby Care Logo.png"
              alt="Sharma Children And Maternity Hospital Logo"
              width={44}
              height={44}
              priority
              className="h-full w-full object-contain p-0.5"
            />
          </span>
          <div className="min-w-0">
            <span className="block truncate font-[family-name:var(--font-poppins)] text-sm font-bold leading-tight text-[#12304A] sm:text-base">
              Sharma Children &amp; Maternity
            </span>
            <span className="block truncate text-[11px] font-medium text-[#0A6EBD] sm:text-xs">
              Hospital • Rajapeth, Amravati
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#E8F4FD] font-semibold text-[#0A6EBD]"
                    : "text-[#12304A] hover:bg-[#F7FAFD] hover:text-[#0A6EBD]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact#appointment-form"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0A6EBD] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#085A9C] hover:shadow"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Appointment</span>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#E3EDF5] bg-[#F7FAFD] text-[#12304A] shadow-2xs transition-all hover:border-[#0A6EBD]/40 hover:bg-[#E8F4FD] active:scale-95 lg:hidden"
          aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={drawerOpen}
          aria-controls="mobile-navigation-drawer"
        >
          <span className="flex w-5 flex-col items-center gap-1.5" aria-hidden="true">
            <span
              className={`h-0.5 w-5 rounded-full bg-[#12304A] transition-transform duration-300 ${
                drawerOpen ? "translate-y-2 rotate-45 bg-[#0A6EBD]" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-[#0A6EBD] transition-opacity duration-200 ${
                drawerOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-[#12304A] transition-transform duration-300 ${
                drawerOpen ? "-translate-y-2 -rotate-45 bg-[#0A6EBD]" : ""
              }`}
            />
          </span>
        </button>
      </div>
      </header>

      <MobileNavigation
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
}
