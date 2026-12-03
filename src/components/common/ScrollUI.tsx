"use client";

import { useEffect, useState } from "react";
import { LuArrowUp as ArrowUp } from "react-icons/lu";

export function ScrollUI() {
  const [progress, setProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min((scrollY / docHeight) * 100, 100) : 0;
      setProgress(pct);
      setShowBackToTop(scrollY > 300);

      const header = document.querySelector("header");
      if (header) {
        header.classList.toggle("header-scrolled", scrollY > 50);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 h-[3px] w-full bg-transparent"
      >
        <div
          className="h-full bg-[#0A6EBD] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Back to Top Floating Button (above mobile sticky bar / desktop floating widget) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-20 right-4 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#12304A] text-white shadow-lg transition-all duration-300 hover:bg-[#0A6EBD] lg:bottom-38 lg:right-6 ${
          showBackToTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>
    </>
  );
}
