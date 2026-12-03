import { z } from "zod";

export const ENQUIRY_TYPES = [
  "Maternity & Pregnancy Consultation",
  "Gynecology Consultation",
  "Pediatric / Child Health Consultation",
  "OPD Timings Confirmation",
  "General Hospital Enquiry",
] as const;

export const contactFormSchema = z.object({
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
      "Please enter a valid 10-digit Indian mobile number (e.g., 9876543210 or +919876543210)."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  enquiryType: z.enum(ENQUIRY_TYPES, {
    message: "Please select an appointment or enquiry type.",
  }),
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
  // Honeypot field for spam protection (must stay empty)
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export function sanitizeText(input: string): string {
  return input
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
