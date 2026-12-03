"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  LuX as X,
  LuChevronLeft as ChevronLeft,
  LuChevronRight as ChevronRight,
} from "react-icons/lu";
import type { GalleryItem } from "@/types";

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const currentItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (!currentItem || !currentItem.src || activeIndex === null) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12304A]/92 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (Math.abs(diff) > 50 && items.length > 1) {
          onChangeIndex(
            diff < 0
              ? (activeIndex + 1) % items.length
              : (activeIndex - 1 + items.length) % items.length
          );
        }
        touchStartX.current = null;
      }}
    >
      <div
        className="relative w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl animate-[formFadeIn_0.22s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#12304A] shadow-md transition-colors hover:bg-white hover:text-[#0A6EBD]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative h-[68vh] w-full bg-[#0d2438] sm:h-[78vh]">
          <Image
            src={currentItem.src}
            alt={currentItem.alt}
            fill
            quality={95}
            priority
            sizes="(max-width: 1280px) 100vw, 1152px"
            className="object-contain p-2 sm:p-4"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E3EDF5] bg-white p-4 sm:px-6 sm:py-4">
          <div className="min-w-0 flex-1">
            <p className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#12304A] sm:text-base">
              {currentItem.title}
            </p>
            <p className="mt-0.5 text-xs text-[#536273] sm:text-sm">
              {currentItem.caption}
            </p>
          </div>

          {items.length > 1 && (
            <div className="flex shrink-0 items-center gap-2">
              <span className="mr-1 text-xs font-medium text-[#536273]">
                {activeIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + items.length) % items.length)
                }
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E3EDF5] text-[#12304A] transition-colors hover:bg-[#E8F4FD] hover:text-[#0A6EBD]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E3EDF5] text-[#12304A] transition-colors hover:bg-[#E8F4FD] hover:text-[#0A6EBD]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
