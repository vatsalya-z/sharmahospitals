import Image from "next/image";
import {
  LuBuilding2 as Building2,
  LuCamera as Camera,
  LuExpand as Expand,
} from "react-icons/lu";
import type { GalleryItem } from "@/types";

interface GallerySlotCardProps {
  item: GalleryItem;
  onSelect?: () => void;
}

export function GallerySlotCard({ item, onSelect }: GallerySlotCardProps) {
  return (
    <div className="card-interactive group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E3EDF5] bg-white shadow-sm">
      <div className="card-img-wrap relative aspect-[4/3] w-full bg-[#E8F4FD]">
        {item.src ? (
          <>
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
            {onSelect && (
              <button
                type="button"
                onClick={onSelect}
                aria-label={`View ${item.title} in full screen`}
                className="absolute inset-0 flex items-center justify-center bg-[#12304A]/0 transition-colors group-hover:bg-[#12304A]/30"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0A6EBD] opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                  <Expand className="h-5 w-5" aria-hidden="true" />
                </span>
              </button>
            )}
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#E8F4FD] to-[#F7FAFD] p-3 text-center sm:p-6">
            <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#0A6EBD] shadow-xs sm:mb-3 sm:h-12 sm:w-12">
              {item.category === "Hospital Exterior" ? (
                <Building2 className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              ) : (
                <Camera className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              )}
            </span>
            <p className="font-[family-name:var(--font-poppins)] text-xs font-semibold text-[#12304A] sm:text-sm">
              {item.title}
            </p>
            <p className="mt-1 hidden max-w-[240px] text-xs text-[#536273] sm:mt-1.5 sm:block">
              {item.sourceNote}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <span className="inline-block w-fit rounded-full bg-[#E8F4FD] px-2.5 py-0.5 text-[10px] font-semibold text-[#0A6EBD] sm:text-[11px]">
          {item.category}
        </span>
        <h3 className="mt-2 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#12304A] sm:text-base">
          {item.title}
        </h3>
        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#536273] sm:line-clamp-none sm:text-sm">
          {item.caption}
        </p>
      </div>
    </div>
  );
}
