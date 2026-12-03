import { Reveal } from "@/components/common/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  id,
}: SectionHeadingProps) {
  return (
    <Reveal direction="up" className="mx-auto mb-8 max-w-2xl text-center sm:mb-10 lg:mb-12">
      {eyebrow && (
        <span className="mb-2.5 inline-block rounded-full bg-[#E8F4FD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0A6EBD]">
          {eyebrow}
        </span>
      )}
      <h2
        id={id}
        className="text-section-fluid font-[family-name:var(--font-poppins)] font-bold tracking-tight text-[#12304A]"
      >
        {title}
        <span aria-hidden="true" className="heading-accent-line" />
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#536273] sm:text-base lg:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
