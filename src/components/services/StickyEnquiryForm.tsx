"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  LuLoaderCircle as Loader2,
  LuCircleCheckBig as CheckCircle2,
  LuTriangleAlert as AlertTriangle,
  LuPhoneCall as Phone,
  LuSend as Send,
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
  serviceEnquirySchema,
  formatServiceSanitized,
  type ServiceEnquiryValues,
} from "@/lib/service-validation";
import { hospitalInfo } from "@/data/hospital";
import { medicalServices } from "@/data/services";

interface StickyEnquiryFormProps {
  serviceName: string;
  serviceSlug: string;
}

export function StickyEnquiryForm({
  serviceName,
  serviceSlug,
}: StickyEnquiryFormProps) {
  const serviceUrl = `${hospitalInfo.siteUrl}/services/${serviceSlug}`;
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
    whatsappUrl?: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, dirtyFields, isSubmitting },
  } = useForm<ServiceEnquiryValues>({
    resolver: zodResolver(serviceEnquirySchema),
    mode: "onTouched",
    defaultValues: {
      patientName: "",
      mobileNumber: "",
      email: "",
      serviceName,
      serviceUrl,
      preferredDate: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (data: ServiceEnquiryValues) => {
    setStatus(null);
    if (data.website && data.website.length > 0) return;

    const clean = formatServiceSanitized(data);

    // Optional server delivery if webhook/Resend is configured
    let serverOk = false;
    let serverMsg = "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, submittedAt: clean.submittedAt }),
      });
      const json = await res.json();
      serverOk = Boolean(res.ok && json.ok);
      serverMsg = json.message || "";
    } catch {
      serverOk = false;
    }

    if (hospitalInfo.whatsapp.enabled && hospitalInfo.whatsapp.number) {
      const waText = [
        `*Service Consultation Enquiry — ${hospitalInfo.name}*`,
        `*Service:* ${clean.serviceName}`,
        `*Service URL:* ${clean.serviceUrl}`,
        `*Patient Name:* ${clean.patientName}`,
        `*Mobile Number:* ${clean.mobileNumber}`,
        `*Email:* ${clean.email || "Not provided"}`,
        `*Preferred Date:* ${clean.preferredDate || "Not specified"}`,
        `*Message:* ${clean.message}`,
        `*Submitted At:* ${clean.submittedAt}`,
      ].join("\n");

      const whatsappUrl = `https://wa.me/${hospitalInfo.whatsapp.number}?text=${encodeURIComponent(
        waText
      )}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      setStatus({
        type: "success",
        message:
          "Your consultation enquiry is ready on WhatsApp. Click below if WhatsApp did not open automatically.",
        whatsappUrl,
      });
      reset({
        patientName: "",
        mobileNumber: "",
        email: "",
        serviceName,
        serviceUrl,
        preferredDate: "",
        message: "",
        website: "",
      });
      return;
    }

    if (serverOk) {
      setStatus({
        type: "success",
        message: serverMsg,
      });
      reset({
        patientName: "",
        mobileNumber: "",
        email: "",
        serviceName,
        serviceUrl,
        preferredDate: "",
        message: "",
        website: "",
      });
      return;
    }

    setStatus({
      type: "error",
      message:
        serverMsg ||
        "Online enquiry delivery is not yet configured on the server. Please call +91 72125 65747 directly so our desk can assist you.",
    });
  };

  return (
    <aside
      id="service-enquiry-form"
      className="form-card scroll-mt-24 p-6 sm:p-7 lg:sticky lg:top-[100px] lg:self-start"
    >
      <div className="form-blob" aria-hidden="true" />
      <h2 className="relative text-center font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A] lg:text-left">
        Book a Consultation
      </h2>
      <p className="relative mt-1.5 text-center text-xs text-[#536273] lg:text-left sm:text-sm">
        Enquire about <strong>{serviceName}</strong> at Sharma Children And
        Maternity Hospital.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative mt-5 space-y-4">
        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="service-website">Website</label>
          <input
            id="service-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
          <input type="hidden" {...register("serviceUrl")} />
        </div>

        <div className="form-group">
          <label htmlFor="svc-patientName" className="form-label">
            Patient Name <span className="text-red-600">*</span>
          </label>
          <div className="form-input-wrap">
            <User className="form-input-icon h-4 w-4" aria-hidden="true" />
            <input
              id="svc-patientName"
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.patientName)}
              aria-describedby={errors.patientName ? "svc-patientName-error" : undefined}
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
            <p id="svc-patientName-error" role="alert" className="form-error">
              {errors.patientName.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="svc-mobileNumber" className="form-label">
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <div className="form-input-wrap">
            <Phone className="form-input-icon h-4 w-4" aria-hidden="true" />
            <input
              id="svc-mobileNumber"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              aria-invalid={Boolean(errors.mobileNumber)}
              aria-describedby={errors.mobileNumber ? "svc-mobileNumber-error" : undefined}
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
            <p id="svc-mobileNumber-error" role="alert" className="form-error">
              {errors.mobileNumber.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="svc-email" className="form-label">
            Email <span className="text-xs font-normal text-[#536273]">(Optional)</span>
          </label>
          <div className="form-input-wrap">
            <Mail className="form-input-icon h-4 w-4" aria-hidden="true" />
            <input
              id="svc-email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "svc-email-error" : undefined}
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
            <p id="svc-email-error" role="alert" className="form-error">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="svc-serviceName" className="form-label">
            Service <span className="text-red-600">*</span>
          </label>
          <div className="form-input-wrap">
            <Stethoscope className="form-input-icon h-4 w-4" aria-hidden="true" />
            <select
              id="svc-serviceName"
              {...register("serviceName")}
              className="form-input form-select form-input--with-icon"
            >
              {medicalServices.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="svc-preferredDate" className="form-label">
            Preferred Date{" "}
            <span className="text-xs font-normal text-[#536273]">(Optional)</span>
          </label>
          <div className="form-input-wrap">
            <Calendar className="form-input-icon h-4 w-4" aria-hidden="true" />
            <input
              id="svc-preferredDate"
              type="date"
              {...register("preferredDate")}
              className="form-input form-input--with-icon"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="svc-message" className="form-label">
            Message <span className="text-red-600">*</span>
          </label>
          <div className="form-input-wrap">
            <MessageSquare
              className="form-input-icon form-input-icon--top h-4 w-4"
              aria-hidden="true"
            />
            <textarea
              id="svc-message"
              rows={3}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "svc-message-error" : undefined}
              placeholder="Share your consultation query..."
              {...register("message")}
              className={`form-input form-textarea form-input--with-icon ${
                !errors.message && dirtyFields.message ? "form-input--valid" : ""
              }`}
            />
          </div>
          {errors.message && (
            <p id="svc-message-error" role="alert" className="form-error">
              {errors.message.message}
            </p>
          )}
        </div>

        {status && (
          <div
            role="status"
            className={`space-y-2.5 rounded-2xl border p-3.5 text-xs animate-[formFadeIn_0.3s_ease-out] ${
              status.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-amber-200 bg-amber-50 text-amber-950"
            }`}
          >
            <div className="flex items-start gap-2">
              {status.type === "success" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              )}
              <p className="leading-relaxed">{status.message}</p>
            </div>
            {status.whatsappUrl && (
              <a
                href={status.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-1.5 font-semibold text-white hover:bg-[#1ebe5d]"
              >
                <FaWhatsapp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send on WhatsApp</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
            {status.type === "error" && (
              <a
                href={hospitalInfo.phone.href}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A6EBD] px-3 py-1.5 font-semibold text-white hover:bg-[#085A9C]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call {hospitalInfo.phone.display}</span>
              </a>
            )}
          </div>
        )}

        <div className="space-y-2.5 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full cursor-pointer px-5 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting...</span>
              </>
            ) : status?.type === "success" ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-200" aria-hidden="true" />
                <span>Enquiry Ready — Submit Another</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit Enquiry</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[#536273]">
            <Lock className="h-3.5 w-3.5 text-[#0A6EBD]" aria-hidden="true" />
            <span>Your information is safe with us.</span>
          </p>
        </div>
      </form>
    </aside>
  );
}
