import Link from "next/link";
import {
  LuArrowRight as ArrowRight,
} from "react-icons/lu";
import { galleryItems } from "@/data/gallery";
import { SectionHeading } from "@/components/common/SectionHeading";
import { GallerySlotCard } from "@/components/common/GallerySlotCard";

const PREVIEW_IDS = [
  "hospital-exterior-entrance",
  "maternity-ward-beds",
  "family-pediatric-corridor",
];

export function GalleryPreview() {
  const previewItems = PREVIEW_IDS.map((id) =>
    galleryItems.find((item) => item.id === id)
  ).filter((item): item is (typeof galleryItems)[number] => Boolean(item));

  return (
    <section
      id="gallery-preview"
      aria-labelledby="gallery-preview-heading"
      className="bg-[#F7FAFD] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="gallery-preview-heading"
          eyebrow="Hospital Environment"
          title="Inside Sharma Children And Maternity Hospital"
          subtitle="Explore our exterior, reception, and dedicated patient-care spaces in Rajapeth, Amravati."
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {previewItems.map((item) => (
            <GallerySlotCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/gallery"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#085A9C] hover:shadow"
          >
            <span>View All Gallery</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
