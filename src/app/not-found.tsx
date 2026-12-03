import Link from "next/link";
import { LuHouse as Home, LuPhone as Phone } from "react-icons/lu";
import { hospitalInfo } from "@/data/hospital";

export default function NotFound() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <span className="inline-block rounded-full bg-[#E8F4FD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0A6EBD]">
          404 — Page Not Found
        </span>
        <h1 className="mt-4 font-[family-name:var(--font-poppins)] text-3xl font-bold text-[#12304A] sm:text-4xl">
          We Could Not Find That Page
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#536273] sm:text-base">
          The page you are looking for may have been moved or does not exist.
          Return to our homepage or contact {hospitalInfo.name} directly.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#085A9C]"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <a
            href={hospitalInfo.phone.href}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#E3EDF5] bg-white px-6 py-3 text-sm font-semibold text-[#12304A] hover:border-[#0A6EBD]"
          >
            <Phone className="h-4 w-4 text-[#0A6EBD]" aria-hidden="true" />
            <span>Call {hospitalInfo.phone.display}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
