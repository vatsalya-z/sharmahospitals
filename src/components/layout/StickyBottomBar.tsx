"use client";

import Link from "next/link";
import {
  LuPhoneCall as Phone,
  LuCalendarCheck as CalendarCheck,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { hospitalInfo } from "@/data/hospital";

export function StickyBottomBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E3EDF5] bg-white/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(18,48,74,0.1)] backdrop-blur-md lg:hidden"
      role="region"
      aria-label="Quick hospital actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={hospitalInfo.phone.href}
          className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl border border-[#E3EDF5] bg-[#E8F4FD] px-2 py-1.5 text-[11px] font-semibold text-[#0A6EBD] transition-transform active:scale-[0.97] active:bg-[#d5eafb]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call</span>
        </a>

        {hospitalInfo.whatsapp.enabled && hospitalInfo.whatsapp.href ? (
          <a
            href={hospitalInfo.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl border border-[#25D366]/25 bg-[#25D366]/10 px-2 py-1.5 text-[11px] font-semibold text-[#128C7E] transition-transform active:scale-[0.97] active:bg-[#25D366]/20"
          >
            <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <Link
            href="/contact#whatsapp-info"
            className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl border border-[#25D366]/25 bg-[#25D366]/10 px-2 py-1.5 text-[11px] font-semibold text-[#12304A] transition-transform active:scale-[0.97] active:bg-[#25D366]/20"
            aria-label="WhatsApp enquiry information"
          >
            <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
            <span>WhatsApp</span>
          </Link>
        )}

        <Link
          href="/contact#appointment-form"
          className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl bg-gradient-to-r from-[#0A6EBD] to-[#1E88E5] px-2 py-1.5 text-[11px] font-semibold text-white shadow-sm transition-transform active:scale-[0.97]"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span>Appointment</span>
        </Link>
      </div>
    </div>
  );
}
