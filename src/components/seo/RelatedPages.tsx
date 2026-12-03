import Link from "next/link";
import {
  LuArrowRight as ArrowRight,
} from "react-icons/lu";
import { relatedPagesMap } from "@/lib/seo/internalLinks";
import { SectionHeading } from "@/components/common/SectionHeading";

interface RelatedPagesProps {
  currentPath: "/about" | "/blog" | "/gallery" | "/contact";
  bgClassName?: string;
}

export function RelatedPages({
  currentPath,
  bgClassName = "bg-white",
}: RelatedPagesProps) {
  const links = relatedPagesMap[currentPath];
  if (!links || links.length === 0) return null;

  return (
    <section
      aria-label="Explore related hospital pages"
      className={`py-12 sm:py-14 ${bgClassName}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Explore More"
          title="Helpful Hospital Resources"
          subtitle="Navigate directly to related services, doctor information, and appointment support."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
          {links.map((item) => (
            <div
              key={item.href}
              className="flex h-full cursor-pointer flex-col rounded-2xl border border-[#E3EDF5] bg-[#F7FAFD] p-5 transition-colors hover:border-[#0A6EBD]/40 hover:bg-white hover:shadow-sm sm:p-6"
            >
              <h3 className="font-[family-name:var(--font-poppins)] text-base font-semibold text-[#12304A] sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-[#536273] sm:text-sm">
                {item.description}
              </p>
              <div className="mt-4">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A6EBD] hover:text-[#085A9C] hover:underline"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
