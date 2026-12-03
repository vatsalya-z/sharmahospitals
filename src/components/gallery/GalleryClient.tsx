"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  LuX as X,
  LuChevronLeft as ChevronLeft,
  LuChevronRight as ChevronRight,
} from "react-icons/lu";
import type { GalleryItem } from "@/types";
import { GallerySlotCard } from "@/components/common/GallerySlotCard";

interface GalleryClientProps {
  items: GalleryItem[];
}

export function GalleryClient({ items }: GalleryClientProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const activeItemsWithImages = items.filter((item) => item.src !== null);
  const currentLightboxItem =
    activeIndex !== null ? activeItemsWithImages[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % activeItemsWithImages.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + activeItemsWithImages.length) %
            activeItemsWithImages.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, activeItemsWithImages.length]);

  const openLightboxForItem = (itemId: string) => {
    const idx = activeItemsWithImages.findIndex((i) => i.id === itemId);
    if (idx !== -1) setActiveIndex(idx);
  };

  return (
    <div>
      {/* Responsive Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {items.map((item) => (
          <GallerySlotCard
            key={item.id}
            item={item}
            onSelect={
              item.src ? () => openLightboxForItem(item.id) : undefined
            }
          />
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {currentLightboxItem &&
        currentLightboxItem.src &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={currentLightboxItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#12304A]/90 p-4 backdrop-blur-sm"
            onClick={() => setActiveIndex(null)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff =
                (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              if (Math.abs(diff) > 50 && activeItemsWithImages.length > 1) {
                if (diff < 0) {
                  setActiveIndex(
                    (prev) =>
                      ((prev ?? 0) + 1) % activeItemsWithImages.length
                  );
                } else {
                  setActiveIndex(
                    (prev) =>
                      ((prev ?? 0) - 1 + activeItemsWithImages.length) %
                      activeItemsWithImages.length
                  );
                }
              }
              touchStartX.current = null;
            }}
          >
            <div
              className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image viewer"
                className="absolute right-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#12304A] shadow-md transition-colors hover:bg-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative h-[58dvh] max-h-[520px] min-h-[220px] w-full shrink-0 bg-[#12304A] sm:h-[64dvh]">
                <Image
                  src={currentLightboxItem.src}
                  alt={currentLightboxItem.alt}
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>

              <div className="flex shrink-0 items-center justify-between gap-4 p-4 sm:p-5">
                <div>
                  <h3 className="font-[family-name:var(--font-poppins)] text-base font-semibold text-[#12304A]">
                    {currentLightboxItem.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#536273] sm:text-sm">
                    {currentLightboxItem.caption}
                  </p>
                </div>

                {activeItemsWithImages.length > 1 && (
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={() =>
                        setActiveIndex(
                          (prev) =>
                            ((prev ?? 0) - 1 + activeItemsWithImages.length) %
                            activeItemsWithImages.length
                        )
                      }
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E3EDF5] text-[#12304A] transition-colors hover:bg-[#E8F4FD]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={() =>
                        setActiveIndex(
                          (prev) =>
                            ((prev ?? 0) + 1) % activeItemsWithImages.length
                        )
                      }
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E3EDF5] text-[#12304A] transition-colors hover:bg-[#E8F4FD]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
