"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  LuX as X,
  LuCalendarCheck as CalendarCheck,
} from "react-icons/lu";
import { ContactForm } from "@/components/common/ContactForm";

const POPUP_DELAY_MS = 10000;

export function BookingPopupModal() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [pathname]);
  

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12304A]/65 p-4 backdrop-blur-xs"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E3EDF5] border-t-4 border-t-[#0A6EBD] bg-white p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close appointment booking popup"
          className="absolute right-3.5 top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E3EDF5] bg-[#F7FAFD] text-[#12304A] transition-colors hover:bg-[#E8F4FD] hover:text-[#0A6EBD]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="pr-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F4FD] px-2.5 py-1 text-[11px] font-semibold text-[#0A6EBD]">
            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick Appointment</span>
          </span>
          <h2
            id="booking-popup-title"
            className="mt-2 font-[family-name:var(--font-poppins)] text-lg font-bold text-[#12304A] sm:text-xl"
          >
            Book a Consultation
          </h2>
          <p className="mt-1 text-xs text-[#536273] sm:text-sm">
            Share your details and our hospital desk will assist you with OPD
            timings and appointment scheduling.
          </p>
        </div>

        <div className="mt-4">
          <ContactForm compact />
        </div>
      </div>
    </div>
  );
}
