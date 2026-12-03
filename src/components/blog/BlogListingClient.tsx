"use client";

import { useState, useMemo } from "react";
import { LuSearch as Search } from "react-icons/lu";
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
