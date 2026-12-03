"use client";

import Link from "next/link";
import { LuPhoneCall as PhoneCall } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { hospitalInfo } from "@/data/hospital";

export function DesktopFloatingWidget() {
  const whatsappEnabled = Boolean(
    hospitalInfo.whatsapp.enabled && hospitalInfo.whatsapp.href
  );

  return (
    <div
      className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 lg:flex"
      role="region"
      aria-label="Quick contact floating actions"
    >
      {/* WhatsApp Floating Button */}
      {whatsappEnabled && hospitalInfo.whatsapp.href ? (
        <a
          href={hospitalInfo.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          title="Chat on WhatsApp"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#1ebe5d] hover:shadow-xl active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        >
          <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
        </a>
      ) : (
        <Link
          href="/contact#appointment-form"
          title="WhatsApp / Appointment Enquiry"
          aria-label="Send WhatsApp or appointment enquiry"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#1ebe5d] hover:shadow-xl active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        >
          <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
        </Link>
      )}

      {/* Call Floating Button */}
      <a
        href={hospitalInfo.phone.href}
        title={`Call ${hospitalInfo.phone.display}`}
        aria-label={`Call ${hospitalInfo.phone.display}`}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#0A6EBD] to-[#1E88E5] text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A6EBD]"
      >
        <PhoneCall className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
