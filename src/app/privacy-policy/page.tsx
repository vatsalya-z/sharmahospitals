import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { hospitalInfo } from "@/data/hospital";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | Sharma Children And Maternity Hospital",
  description:
    "Privacy policy for Sharma Children And Maternity Hospital website and patient enquiry form.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ name: "Privacy Policy", path: "/privacy-policy" }]}
        />
        <h1 className="mt-2 font-[family-name:var(--font-poppins)] text-3xl font-bold text-[#12304A]">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-[#536273]">
          {hospitalInfo.name} • {hospitalInfo.address.city},{" "}
          {hospitalInfo.address.state}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#536273] sm:text-base">
          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#12304A]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit an appointment or consultation enquiry on our
              website, we collect only the details you voluntarily provide, such
              as patient name, mobile number, optional email address, enquiry
              type, preferred date, and your message.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#12304A]">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              Submitted contact details are used solely to respond to your
              hospital enquiry, confirm OPD timings, or assist with scheduling
              an appointment at {hospitalInfo.name}.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#12304A]">
              3. Medical Information Disclaimer
            </h2>
            <p className="mt-2">
              Educational articles on this website are for general health
              awareness only and do not replace an in-person medical
              consultation. Please avoid sharing sensitive diagnostic reports
              through the general website enquiry form.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#12304A]">
              4. Contact Us
            </h2>
            <p className="mt-2">
              For questions regarding this policy or your enquiry, please call{" "}
              <a
                href={hospitalInfo.phone.href}
                className="font-semibold text-[#0A6EBD] hover:underline"
              >
                {hospitalInfo.phone.display}
              </a>{" "}
              or visit us at {hospitalInfo.address.full}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
