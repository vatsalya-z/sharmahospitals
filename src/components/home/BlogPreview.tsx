import Link from "next/link";
import {
  LuArrowRight as ArrowRight,
} from "react-icons/lu";
import { blogPosts } from "@/data/blogs";
import { SectionHeading } from "@/components/common/SectionHeading";
import { BlogCard } from "@/components/common/BlogCard";

export function BlogPreview() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <section
      id="health-blog"
      aria-labelledby="blog-preview-heading"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="blog-preview-heading"
          eyebrow="Health Education"
          title="Latest Maternity &amp; Child Health Articles"
          subtitle="Medically responsible awareness articles to guide expecting mothers, women, and parents."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0A6EBD] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#085A9C] hover:shadow"
          >
            <span>Read All Health Articles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
