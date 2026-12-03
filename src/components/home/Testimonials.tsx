"use client";

import { useState, useRef } from "react";
import {
  LuExternalLink as ExternalLink,
  LuMessageSquareQuote as MessageSquareQuote,
  LuMapPin as MapPin,
  LuShieldCheck as ShieldCheck,
  LuChevronLeft as ChevronLeft,
  LuChevronRight as ChevronRight,
} from "react-icons/lu";
import { hospitalInfo } from "@/data/hospital";
import { SectionHeading } from "@/components/common/SectionHeading";

const verifiedReviewPlatforms = [
  {
    platform: "Google Business Profile",
    badge: "Primary Source",
    title: "Verified Google Patient Reviews",
    summary:
      "Read genuine visitor feedback, hospital photos, and location directions shared directly by patients and families on Google.",
    href: hospitalInfo.maps.googleBusinessProfileUrl,
    ctaLabel: "Read Google Reviews",
    icon: MapPin,
  },
  {
    platform: "Practo",
    badge: "Healthcare Directory",
    title: "Practo Clinic & Doctor Listing",
    summary:
      "View clinic profile details, specialty information, and patient feedback for Sharma Children And Maternity Hospital on Practo.",
    href: "https://www.practo.com/amravati/clinic/sharma-hospital-behind-sbi-bank-nawathe-plot-amravati-rajapeth",
    ctaLabel: "View on Practo",
    icon: ShieldCheck,
  },
  {
    platform: "Justdial",
    badge: "Local Directory",
    title: "Justdial Visitor Feedback",
    summary:
      "Explore local visitor ratings, clinic landmark details in Rajapeth, and community feedback on Justdial.",
    href: "https://www.justdial.com/Amravati/Sharma-Maternity-Children-Hospital-Opposite-Dussehra-Maidan-Behind-State-Bank-Of-India-Navathe-Rajapeth/9999PX721-X721-180401115726-K7G8_BZDET",
    ctaLabel: "View on Justdial",
    icon: MessageSquareQuote,
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const total = verifiedReviewPlatforms.length;

  const scrollToSlide = (index: number) => {
    const safeIndex = (index + total) % total;
    setActiveIndex(safeIndex);
    const track = trackRef.current;
    if (track) {
      const slide = track.children[safeIndex] as HTMLElement | undefined;
      if (slide) {
        track.scrollTo({
          left: slide.offsetLeft,
          behavior: "smooth",
        });
      }
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index >= 0 && index < total && index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  return (
    <section
      id="patient-feedback"
      aria-labelledby="feedback-heading"
      className="bg-[#E8F4FD]/60 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="feedback-heading"
          eyebrow="Verified Patient Feedback"
          title="Read Authentic Patient Experiences"
          subtitle="To maintain complete transparency, we link directly to verified public review platforms instead of publishing unverified or fabricated quotes."
        />

        {/* Mobile Swipeable Slider + Desktop 3-Column Grid */}
        <div className="relative">
          {/* Desktop Navigation Arrows (visible on sm/md when scrolling, or lg overview) */}
          <div className="mb-4 flex items-center justify-end gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Previous feedback card"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E3EDF5] bg-white text-[#12304A] shadow-xs transition-colors hover:bg-[#E8F4FD] active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Next feedback card"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E3EDF5] bg-white text-[#12304A] shadow-xs transition-colors hover:bg-[#E8F4FD] active:scale-95"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff =
                (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              if (Math.abs(diff) > 45) {
                scrollToSlide(diff < 0 ? activeIndex + 1 : activeIndex - 1);
              }
              touchStartX.current = null;
            }}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0"
          >
            {verifiedReviewPlatforms.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.platform}
                  className="w-full shrink-0 snap-center sm:w-[calc(50%-0.5rem)] lg:w-auto"
                >
                  <article className="card-interactive card-border-accent flex h-full cursor-pointer flex-col rounded-2xl border border-[#E3EDF5] bg-white p-5 shadow-sm sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="card-icon flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F4FD] text-[#0A6EBD]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#F7FAFD] px-3 py-1 text-xs font-semibold text-[#0A6EBD]">
                        {item.badge}
                      </span>
                    </div>

                    <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#536273]">
                      {item.platform}
                    </p>

                    <h3 className="mt-1 font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#12304A]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#536273]">
                      {item.summary}
                    </p>

                    <div className="mt-5 border-t border-[#E3EDF5] pt-4">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A6EBD] transition-colors hover:text-[#085A9C] hover:underline"
                      >
                        <span>{item.ctaLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>

          {/* Mobile Pagination Dots */}
          <div
            className="mt-4 flex items-center justify-center gap-2 lg:hidden"
            role="tablist"
            aria-label="Review card slides"
          >
            {verifiedReviewPlatforms.map((item, idx) => (
              <button
                key={item.platform}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                aria-label={`Go to ${item.platform} review card`}
                onClick={() => scrollToSlide(idx)}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${
                  activeIndex === idx
                    ? "w-7 bg-[#0A6EBD]"
                    : "w-2.5 bg-[#0A6EBD]/25 hover:bg-[#0A6EBD]/50"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center sm:mt-10">
          <a
            href={hospitalInfo.maps.googleBusinessProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#085A9C] hover:shadow active:scale-[0.99]"
          >
            <span>View Google Business Profile</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
