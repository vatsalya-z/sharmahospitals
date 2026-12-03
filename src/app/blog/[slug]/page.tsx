import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  Clock,
  UserCheck,
  AlertCircle,
  ListChecks,
  ArrowLeft,
} from "lucide-react";
import { blogPosts, getBlogBySlug, getRelatedBlogs } from "@/data/blogs";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { BlogCard } from "@/components/common/BlogCard";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { FinalCTA } from "@/components/home/FinalCTA";
import { SectionHeading } from "@/components/common/SectionHeading";
import { buildPageMetadata, getArticleJsonLd } from "@/lib/seo";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested health article could not be found.",
      path: `/blog/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${post.title} | Sharma Hospital Blog`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
    image: post.image,
    keywords: [post.category, "Amravati Maternity Health", "Child Health Tips"],
  });
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogs(post.slug, post.category, 3);
  const articleJsonLd = getArticleJsonLd(post);

  return (
    <>
      <article className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Blog", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ]}
          />

          <div className="mt-4">
            <span className="inline-block rounded-full bg-[#E8F4FD] px-3.5 py-1 text-xs font-semibold text-[#0A6EBD]">
              {post.category}
            </span>

            <h1 className="mt-3 font-[family-name:var(--font-poppins)] text-2xl font-bold leading-tight text-[#12304A] sm:text-4xl">
              {post.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#E3EDF5] pb-5 text-xs text-[#536273] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <UserCheck className="h-4 w-4 text-[#0A6EBD]" aria-hidden="true" />
                <span>
                  {post.author} ({post.authorRole})
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0A6EBD]" aria-hidden="true" />
                <time dateTime={post.publishedAt}>
                  {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0A6EBD]" aria-hidden="true" />
                <span>{post.readingTime}</span>
              </span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-3xl border border-[#E3EDF5] bg-[#E8F4FD] shadow-sm">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          {/* Table of Contents */}
          <nav
            aria-label="Table of contents"
            className="mt-8 rounded-2xl border border-[#E3EDF5] bg-[#F7FAFD] p-5 sm:p-6"
          >
            <h2 className="flex items-center gap-2 font-[family-name:var(--font-poppins)] text-base font-semibold text-[#12304A]">
              <ListChecks className="h-5 w-5 text-[#0A6EBD]" aria-hidden="true" />
              <span>In This Article</span>
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {post.sections.map((section, idx) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-flex items-center gap-2 text-[#0A6EBD] hover:underline"
                  >
                    <span className="text-xs font-semibold text-[#536273]">
                      {idx + 1}.
                    </span>
                    <span>{section.heading}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Article Body */}
          <div className="mt-8 space-y-8">
            {post.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#12304A] sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#536273] sm:text-base">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.bulletPoints && section.bulletPoints.length > 0 && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#12304A] sm:text-base">
                    {section.bulletPoints.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Medical Disclaimer */}
          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#E3EDF5] bg-[#E8F4FD]/60 p-5 text-xs leading-relaxed text-[#12304A] sm:text-sm">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0A6EBD]"
              aria-hidden="true"
            />
            <p>{post.disclaimer}</p>
          </div>

          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A6EBD] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to All Health Articles</span>
            </Link>
          </div>
        </div>
      </article>

      {/* Article-Specific FAQ */}
      <FAQAccordion
        faqs={post.faqs}
        title="Questions About This Topic"
        subtitle="Key takeaways and common patient questions related to this health article."
        eyebrow="Article FAQ"
        sectionId="article-faq"
        bgClassName="bg-[#F7FAFD]"
      />

      {/* Related Articles */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Keep Reading"
            title="Related Health Articles"
            subtitle="Explore more educational guides on maternity, women's healthcare, and child wellness."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((related) => (
              <BlogCard key={related.slug} post={related} />
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </>
  );
}
