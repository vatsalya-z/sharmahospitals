"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LuSearch as Search,
  LuClock as Clock,
  LuArrowRight as ArrowRight,
} from "react-icons/lu";
import type { BlogCategory, BlogPost } from "@/types";
import { BLOG_CATEGORIES } from "@/data/blogs";
import { BlogCard } from "@/components/common/BlogCard";

interface BlogListingClientProps {
  posts: BlogPost[];
}

const ITEMS_PER_PAGE = 6;

export function BlogListingClient({ posts }: BlogListingClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    BlogCategory | "All"
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const featuredPost = useMemo(
    () => posts.find((p) => p.featured) ?? posts[0],
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  return (
    <div className="space-y-12">
      {/* Featured Blog Card */}
      {featuredPost && selectedCategory === "All" && !searchQuery.trim() && (
        <article className="overflow-hidden rounded-3xl border border-[#E3EDF5] bg-white shadow-sm lg:grid lg:grid-cols-12">
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="relative block aspect-video w-full overflow-hidden bg-[#E8F4FD] lg:col-span-6 lg:aspect-auto lg:min-h-[320px]"
          >
            <Image
              src={featuredPost.image}
              alt={featuredPost.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
          </Link>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full bg-[#0A6EBD] px-3 py-1 font-semibold text-white">
                Featured Article
              </span>
              <span className="rounded-full bg-[#E8F4FD] px-3 py-1 font-semibold text-[#0A6EBD]">
                {featuredPost.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[#536273]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {featuredPost.readingTime}
              </span>
            </div>

            <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-2xl font-bold leading-snug text-[#12304A] sm:text-3xl">
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="transition-colors hover:text-[#0A6EBD]"
              >
                {featuredPost.title}
              </Link>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#536273] sm:text-base">
              {featuredPost.excerpt}
            </p>

            <div className="mt-6">
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0A6EBD] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#085A9C]"
              >
                <span>Read Full Article</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Search & Category Filters */}
      <div className="space-y-5">
        <div className="mx-auto max-w-md">
          <label htmlFor="blog-search" className="sr-only">
            Search health articles
          </label>
          <div className="form-input-wrap">
            <Search
              className="form-input-icon h-4 w-4"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(ITEMS_PER_PAGE);
              }}
              placeholder="Search pregnancy, newborn, women's health..."
              className="form-input form-input--with-icon"
            />
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {(["All", ...BLOG_CATEGORIES] as const).map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setVisibleCount(ITEMS_PER_PAGE);
                }}
                className={`min-h-10 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-[#0A6EBD] text-white shadow-xs"
                    : "border border-[#E3EDF5] bg-white text-[#12304A] hover:bg-[#E8F4FD]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Blog Grid */}
      {visiblePosts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#E3EDF5] bg-[#F7FAFD] p-10 text-center">
          <p className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#12304A]">
            No matching articles found
          </p>
          <p className="mt-2 text-sm text-[#536273]">
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-4 inline-flex min-h-10 items-center rounded-xl bg-[#0A6EBD] px-4 py-2 text-sm font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 6)}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#0A6EBD] bg-white px-6 py-2.5 text-sm font-semibold text-[#0A6EBD] transition-colors hover:bg-[#E8F4FD]"
          >
            Load More Articles
          </button>
        </div>
      )}
    </div>
  );
}
