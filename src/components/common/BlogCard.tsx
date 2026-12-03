import Image from "next/image";
import Link from "next/link";
import {
  LuArrowRight as ArrowRight,
  LuClock as Clock,
} from "react-icons/lu";
import type { BlogPost } from "@/types";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="card-interactive card-border-accent group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E3EDF5] bg-white shadow-sm">
      <Link href={`/blog/${post.slug}`} className="card-img-wrap relative aspect-video w-full bg-[#E8F4FD]">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-[#E8F4FD] px-3 py-1 font-semibold text-[#0A6EBD]">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[#536273]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {post.readingTime}
          </span>
        </div>

        <time
          dateTime={post.publishedAt}
          className="mt-2.5 text-[11px] font-medium text-[#536273]"
        >
          {new Date(post.publishedAt).toLocaleDateString("en-IN", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </time>

        <h3 className="mt-1.5 font-[family-name:var(--font-poppins)] text-lg font-semibold leading-snug text-[#12304A]">
          <Link
            href={`/blog/${post.slug}`}
            className="transition-colors hover:text-[#0A6EBD]"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#536273]">
          {post.excerpt}
        </p>

        <div className="mt-auto pt-5">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A6EBD] transition-colors hover:text-[#085A9C]"
          >
            <span>Read More</span>
            <ArrowRight
              className="card-arrow h-4 w-4"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
