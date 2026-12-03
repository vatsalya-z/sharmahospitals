"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  LuX as X,
  LuPhone as Phone,
  LuCalendarCheck as CalendarCheck,
  LuMapPin as MapPin,
  LuHouse as HomeIcon,
  LuHeartHandshake as AboutIcon,
  LuStethoscope as DoctorsIcon,
  LuActivity as ServicesIcon,
  LuBookOpen as BlogIcon,
  LuImages as GalleryIcon,
  LuMail as ContactIcon,
  LuChevronRight as ChevronRight,
} from "react-icons/lu";
import { hospitalInfo } from "@/data/hospital";
import { navLinks } from "@/components/layout/Header";

const navIconMap: Record<string, typeof HomeIcon> = {
  "/": HomeIcon,
  "/about": AboutIcon,
  "/doctors": DoctorsIcon,
  "/services": ServicesIcon,
  "/blog": BlogIcon,
  "/gallery": GalleryIcon,
  "/contact": ContactIcon,
};

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const pathname = usePathname();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          id="mobile-navigation-drawer"
        >
          {/* Backdrop */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#12304A]/45 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Slide-in Side Half-Popup Drawer Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? undefined : { x: "100%" }}
            transition={{ type: "tween", duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 flex w-[78vw] max-w-[320px] flex-col overflow-hidden rounded-l-3xl border-l border-[#E3EDF5] bg-white shadow-2xl sm:w-[60vw] sm:max-w-[360px]"
          >
            <div className="flex items-center justify-between border-b border-[#E3EDF5] bg-[#F7FAFD] px-5 py-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E3EDF5] bg-white shadow-2xs">
                  <Image
                    src="/images/Sharma Hospital Baby Care Logo.png"
                    alt="Sharma Hospital Logo"
                    width={40}
                    height={40}
                    className="h-full w-full object-contain p-0.5"
                  />
                </span>
                <div className="min-w-0">
                  <span className="block truncate font-[family-name:var(--font-poppins)] text-sm font-bold text-[#12304A]">
                    {hospitalInfo.shortName}
                  </span>
                  <span className="block truncate text-[11px] font-medium text-[#0A6EBD]">
                    OPD: {hospitalInfo.timings.listed}
                  </span>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E3EDF5] bg-white text-[#12304A] shadow-2xs transition-colors hover:border-[#0A6EBD]/40 hover:bg-[#E8F4FD] hover:text-[#0A6EBD] active:scale-95"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation links"
              className="flex-1 space-y-1.5 overflow-y-auto px-3.5 py-4"
            >
              {navLinks
                .filter((item) => item.href !== "/gallery")
                .map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : !item.href.startsWith("/#") &&
                      pathname.startsWith(item.href);
                const Icon = navIconMap[item.href] ?? HomeIcon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`group flex min-h-12 items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-all active:scale-[0.99] ${
                      active
                        ? "bg-[#E8F4FD] font-semibold text-[#0A6EBD] shadow-2xs"
                        : "text-[#12304A] hover:bg-[#F7FAFD] hover:text-[#0A6EBD]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                          active
                            ? "bg-white text-[#0A6EBD]"
                            : "bg-[#F7FAFD] text-[#536273] group-hover:bg-[#E8F4FD] group-hover:text-[#0A6EBD]"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform ${
                        active
                          ? "text-[#0A6EBD]"
                          : "text-[#536273]/50 group-hover:translate-x-0.5 group-hover:text-[#0A6EBD]"
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="space-y-2.5 border-t border-[#E3EDF5] bg-[#F7FAFD] p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <Link
                href="/contact#appointment-form"
                onClick={onClose}
                className="btn-primary w-full px-4 py-3 text-sm"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book an Appointment</span>
              </Link>
              <a
                href={hospitalInfo.phone.href}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#E3EDF5] bg-white px-4 py-2.5 text-xs font-semibold text-[#12304A] transition-colors hover:border-[#0A6EBD]/40 hover:text-[#0A6EBD] active:scale-[0.99] sm:text-sm"
              >
                <Phone className="h-4 w-4 text-[#0A6EBD]" aria-hidden="true" />
                <span>Call {hospitalInfo.phone.display}</span>
              </a>
              <a
                href={hospitalInfo.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 pt-1 text-xs font-medium text-[#536273] hover:text-[#0A6EBD]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#0A6EBD]" aria-hidden="true" />
                <span>Rajapeth, Amravati – Get Directions</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
