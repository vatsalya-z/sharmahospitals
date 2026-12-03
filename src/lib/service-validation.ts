import { z } from "zod";
import { sanitizeText } from "@/lib/validation";

export const serviceEnquirySchema = z.object({
  patientName: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for the patient's name.")
    .max(100, "Name must be 100 characters or fewer."),
  mobileNumber: z
    .string()
    .trim()
    .transform((val) => val.replace(/[\s-]/g, ""))
    .refine(
      (val) => /^(\+91)?[6-9]\d{9}$/.test(val),
      "Please enter a valid 10-digit Indian mobile number (e.g., 9876543210)."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  serviceName: z.string().trim().min(2),
  serviceUrl: z.string().trim().min(1),
  preferredDate: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || /^\d{4}-\d{2}-\d{2}$/.test(val),
      "Please select a valid date."
    ),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief message (at least 10 characters).")
    .max(1000, "Message must be 1000 characters or fewer."),
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ServiceEnquiryValues = z.infer<typeof serviceEnquirySchema>;

export function formatServiceSanitized(data: ServiceEnquiryValues) {
  return {
    patientName: sanitizeText(data.patientName),
    mobileNumber: sanitizeText(data.mobileNumber),
    email: data.email ? sanitizeText(data.email) : "",
    serviceName: sanitizeText(data.serviceName),
    serviceUrl: data.serviceUrl,
    preferredDate: data.preferredDate || "",
    message: sanitizeText(data.message),
    submittedAt: new Date().toISOString(),
  };
}
