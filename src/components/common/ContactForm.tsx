"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  LuLoaderCircle as Loader2,
  LuCircleCheckBig as CheckCircle2,
  LuTriangleAlert as AlertTriangle,
  LuPhoneCall as Phone,
  LuExternalLink as ExternalLink,
  LuUser as User,
  LuMail as Mail,
  LuCalendar as Calendar,
  LuStethoscope as Stethoscope,
  LuMessageSquare as MessageSquare,
  LuArrowRight as ArrowRight,
  LuLock as Lock,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import {
  contactFormSchema,
  ENQUIRY_TYPES,
  sanitizeText,
  type ContactFormValues,
} from "@/lib/validation";
import { hospitalInfo } from "@/data/hospital";

interface ContactFormProps {
  defaultEnquiryType?: string;
  compact?: boolean;
}

function buildWhatsAppMessage(data: ContactFormValues): string {
  const lines = [
    `New Appointment / Enquiry — ${hospitalInfo.name}*`,
    "",
    `Patient Name: ${sanitizeText(data.patientName)}`,
    `Mobile Number: ${sanitizeText(data.mobileNumber)}`,
    `Email: ${data.email ? sanitizeText(data.email) : "Not provided"}`,
    `Appointment / Enquiry Type: ${data.enquiryType}`,
    `Preferred Date: ${data.preferredDate || "Not specified"}`,
    `Message: ${sanitizeText(data.message)}`,
  ];
  return lines.join("\n");
}

export function ContactForm({
  defaultEnquiryType,
  compact = false,
}: ContactFormProps) {
  const [serverStatus, setServerStatus] = useState<{
    type: "success" | "error";
    message: string;
    whatsappUrl?: string;
  } | null>(null);

  const matchedEnquiry = ENQUIRY_TYPES.find((t) =>
    defaultEnquiryType
      ? t.toLowerCase().includes(defaultEnquiryType.toLowerCase())
      : false
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, dirtyFields, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    defaultValues: {
      patientName: "",
      mobileNumber: "",
      email: "",
      enquiryType: matchedEnquiry ?? ENQUIRY_TYPES[0],
      preferredDate: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setServerStatus(null);

    // Honeypot spam guard
    if (data.website && data.website.length > 0) {
      return;
    }

    const formattedMessage = buildWhatsAppMessage(data);

    // Best-effort optional server logging/email if configured (never blocks WhatsApp redirect)
    try {
      void fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).catch(() => undefined);
    } catch {
      // Ignore optional backend failure when redirecting via WhatsApp
    }

    if (hospitalInfo.whatsapp.enabled && hospitalInfo.whatsapp.number) {
      const whatsappUrl = `https://wa.me/${hospitalInfo.whatsapp.number}?text=${encodeURIComponent(
        formattedMessage
      )}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      setServerStatus({
        type: "success",
        message:
          "Your appointment/enquiry details are ready on WhatsApp. If WhatsApp did not open automatically, click the button below to send your full details.",
        whatsappUrl,
      });
      reset();
      return;
    }

    // Verified WhatsApp number not yet configured in NEXT_PUBLIC_WHATSAPP_NUMBER
    setServerStatus({
      type: "error",
      message:
        "WhatsApp redirect requires a verified hospital WhatsApp mobile number (NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local). Please configure it or call +91 72125 65747 directly for immediate assistance.",
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={compact ? "space-y-3.5" : "space-y-5"}
      aria-label="Appointment and hospital enquiry form"
    >
      {/* Honeypot field for spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-group">
          <label htmlFor="patientName" className="form-label">
            Patient Name <span className="text-red-600">*</span>
          </label>
          <div className="form-input-wrap">
            <User className="form-input-icon h-4 w-4" aria-hidden="true" />
            <input
              id="patientName"
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.patientName)}
              aria-describedby={errors.patientName ? "patientName-error" : undefined}
              placeholder="Enter patient's full name"
              {...register("patientName")}
              className={`form-input form-input--with-icon form-input--with-status ${
                !errors.patientName && dirtyFields.patientName ? "form-input--valid" : ""
              }`}
            />
            {!errors.patientName && dirtyFields.patientName && (
              <CheckCircle2
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#10B981]"
                aria-hidden="true"
              />
            )}
          </div>
          {errors.patientName && (
            <p id="patientName-error" role="alert" className="form-error">
              {errors.patientName.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="mobileNumber" className="form-label">
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <div className="form-input-wrap">
            <Phone className="form-input-icon h-4 w-4" aria-hidden="true" />
            <input
              id="mobileNumber"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              aria-invalid={Boolean(errors.mobileNumber)}
              aria-describedby={errors.mobileNumber ? "mobileNumber-error" : undefined}
              placeholder="e.g. 9876543210"
              {...register("mobileNumber")}
              className={`form-input form-input--with-icon form-input--with-status ${
                !errors.mobileNumber && dirtyFields.mobileNumber ? "form-input--valid" : ""
              }`}
            />
            {!errors.mobileNumber && dirtyFields.mobileNumber && (
              <CheckCircle2
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#10B981]"
                aria-hidden="true"
              />
            )}
          </div>
          {errors.mobileNumber && (
            <p id="mobileNumber-error" role="alert" className="form-error">
              {errors.mobileNumber.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email <span className="text-xs font-normal text-[#536273]">(Optional)</span>
          </label>
          <div className="form-input-wrap">
            <Mail className="form-input-icon h-4 w-4" aria-hidden="true" />
            <input
              id="email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              placeholder="yourname@example.com"
              {...register("email")}
              className={`form-input form-input--with-icon form-input--with-status ${
                !errors.email && dirtyFields.email ? "form-input--valid" : ""
              }`}
            />
            {!errors.email && dirtyFields.email && (
              <CheckCircle2
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#10B981]"
                aria-hidden="true"
              />
            )}
          </div>
          {errors.email && (
            <p id="email-error" role="alert" className="form-error">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="preferredDate" className="form-label">
            Preferred Date{" "}
            <span className="text-xs font-normal text-[#536273]">(Optional)</span>
          </label>
          <div className="form-input-wrap">
            <Calendar className="form-input-icon h-4 w-4" aria-hidden="true" />
            <input
              id="preferredDate"
              type="date"
              aria-invalid={Boolean(errors.preferredDate)}
              aria-describedby={errors.preferredDate ? "preferredDate-error" : undefined}
              {...register("preferredDate")}
              className="form-input form-input--with-icon"
            />
          </div>
          {errors.preferredDate && (
            <p id="preferredDate-error" role="alert" className="form-error">
              {errors.preferredDate.message}
            </p>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="enquiryType" className="form-label">
          Appointment / Enquiry Type <span className="text-red-600">*</span>
        </label>
        <div className="form-input-wrap">
          <Stethoscope className="form-input-icon h-4 w-4" aria-hidden="true" />
          <select
            id="enquiryType"
            aria-invalid={Boolean(errors.enquiryType)}
            aria-describedby={errors.enquiryType ? "enquiryType-error" : undefined}
            {...register("enquiryType")}
            className="form-input form-select form-input--with-icon"
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        {errors.enquiryType && (
          <p id="enquiryType-error" role="alert" className="form-error">
            {errors.enquiryType.message}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="message" className="form-label">
          Message <span className="text-red-600">*</span>
        </label>
        <div className="form-input-wrap">
          <MessageSquare
            className="form-input-icon form-input-icon--top h-4 w-4"
            aria-hidden="true"
          />
          <textarea
            id="message"
            rows={compact ? 2 : 4}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            placeholder="Briefly share your consultation request or question..."
            {...register("message")}
            className={`form-input form-textarea form-input--with-icon ${
              compact ? "!min-h-[84px]" : ""
            } ${
              !errors.message && dirtyFields.message ? "form-input--valid" : ""
            }`}
          />
        </div>
        {errors.message && (
          <p id="message-error" role="alert" className="form-error">
            {errors.message.message}
          </p>
        )}
      </div>

      {serverStatus && (
        <div
          role="status"
          className={`flex flex-col gap-3 rounded-2xl border p-4 text-sm animate-[formFadeIn_0.3s_ease-out] ${
            serverStatus.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-amber-200 bg-amber-50 text-amber-950"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {serverStatus.type === "success" ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            ) : (
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
            )}
            <p className="leading-relaxed">{serverStatus.message}</p>
          </div>
          {serverStatus.whatsappUrl && (
            <div>
              <a
                href={serverStatus.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1ebe5d]"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                <span>Send Details on WhatsApp</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          )}
          {serverStatus.type === "error" && (
            <div>
              <a
                href={hospitalInfo.phone.href}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0A6EBD] px-4 py-2 text-xs font-semibold text-white hover:bg-[#085A9C]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call {hospitalInfo.phone.display} Now</span>
              </a>
            </div>
          )}
        </div>
      )}

      <div className="space-y-3 pt-1">
        <div className="flex justify-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full cursor-pointer px-8 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:text-base"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                <span>Preparing WhatsApp...</span>
              </>
            ) : serverStatus?.type === "success" ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-emerald-200" aria-hidden="true" />
                <span>Sent — Send Another Enquiry</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <span>Send Enquiry via WhatsApp</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>

        <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#536273]">
          <Lock className="h-3.5 w-3.5 text-[#0A6EBD]" aria-hidden="true" />
          <span>Your information is safe with us.</span>
        </p>
      </div>
    </form>
  );
}
