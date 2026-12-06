import { NextResponse } from "next/server";
import { contactFormSchema, sanitizeText } from "@/lib/validation";
import {
  serviceEnquirySchema,
  formatServiceSanitized,
} from "@/lib/service-validation";
import { hospitalInfo } from "@/data/hospital";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = rateLimitMap.get(ip);

  if (!existing || now > existing.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  existing.count += 1;
  return false;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many requests received. Please wait a minute or call +91 76203 13026 directly.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const isServiceForm = typeof body?.serviceName === "string";

    let sanitizedPayload: Record<string, string>;

    if (isServiceForm) {
      const parsed = serviceEnquirySchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          {
            ok: false,
            message: "Please check the highlighted form fields and try again.",
            errors: parsed.error.flatten().fieldErrors,
          },
          { status: 400 }
        );
      }
      if (parsed.data.website && parsed.data.website.length > 0) {
        return NextResponse.json(
          { ok: false, message: "Invalid submission detected." },
          { status: 400 }
        );
      }
      sanitizedPayload = {
        hospital: hospitalInfo.name,
        ...formatServiceSanitized(parsed.data),
      };
    } else {
      const parsed = contactFormSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          {
            ok: false,
            message: "Please check the highlighted form fields and try again.",
            errors: parsed.error.flatten().fieldErrors,
          },
          { status: 400 }
        );
      }
      if (parsed.data.website && parsed.data.website.length > 0) {
        return NextResponse.json(
          { ok: false, message: "Invalid submission detected." },
          { status: 400 }
        );
      }
      sanitizedPayload = {
        hospital: hospitalInfo.name,
        patientName: sanitizeText(parsed.data.patientName),
        mobileNumber: sanitizeText(parsed.data.mobileNumber),
        email: parsed.data.email ? sanitizeText(parsed.data.email) : "",
        enquiryType: parsed.data.enquiryType,
        preferredDate: parsed.data.preferredDate || "",
        message: sanitizeText(parsed.data.message),
        submittedAt: new Date().toISOString(),
      };
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    const webhookToken = process.env.CONTACT_WEBHOOK_TOKEN?.trim();
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL?.trim();

    if (webhookUrl) {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (webhookToken) {
        headers.Authorization = `Bearer ${webhookToken}`;
      }

      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(sanitizedPayload),
      });

      if (!webhookResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "We could not deliver your enquiry right now. Please call +91 76203 13026 directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          message:
            "Thank you. Your appointment enquiry has been received. Our hospital desk will contact you to confirm OPD availability.",
        },
        { status: 200 }
      );
    }

    if (resendApiKey && recipientEmail) {
      const subjectLabel =
        sanitizedPayload.serviceName || sanitizedPayload.enquiryType;
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: "Sharma Hospital Website <onboarding@resend.dev>",
          to: [recipientEmail],
          subject: `New ${subjectLabel} Enquiry — ${sanitizedPayload.patientName}`,
          text: Object.entries(sanitizedPayload)
            .map(([k, v]) => `${k}: ${v || "Not specified"}`)
            .join("\n"),
        }),
      });

      if (!emailResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Unable to send enquiry email at the moment. Please call +91 76203 13026 directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          message:
            "Thank you. Your enquiry has been forwarded to our hospital desk. We will reach out to confirm timings.",
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message:
          "Online form delivery is not yet configured on the server. Please call +91 76203 13026 directly so our desk can assist you immediately.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "An unexpected error occurred while processing your enquiry. Please call +91 76203 13026.",
      },
      { status: 500 }
    );
  }
}
