import dynamic from "next/dynamic";
import { PageHero } from "@/components/common/PageHero";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { FinalCTA } from "@/components/home/FinalCTA";
import { blogPosts } from "@/data/blogs";
import { blogFaqs } from "@/data/faqs";
import { buildPageMetadata } from "@/lib/seo";

const BlogListingClient = dynamic(
  () =>
    import("@/components/blog/BlogListingClient").then(
      (m) => m.BlogListingClient
    ),
  {
    loading: () => (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="skeleton-shimmer h-72 rounded-2xl" />
        <div className="skeleton-shimmer h-72 rounded-2xl" />
        <div className="skeleton-shimmer h-72 rounded-2xl" />
      </div>
    ),
  }
);

export const metadata = buildPageMetadata({
  title: "Health Blog | Maternity, Women's & Child Care Articles | Sharma Hospital",
  description:
    "Read educational articles on pregnancy care, antenatal checkups, women's health, newborn care, child vaccination, and parenting from Sharma Children And Maternity Hospital, Amravati.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        badge="Patient Health Education"
        title="Healthcare Insights & Wellness Articles"
        description="Explore informative articles about pregnancy care, women's health, newborn care and children's wellness."
        breadcrumb={[{ name: "Blog", path: "/blog" }]}
        image="/images/hospital/hero-blog-education.jpg"
        imageAlt="Expecting mother and parent reviewing maternal and child health guidance at Sharma Children And Maternity Hospital"
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogListingClient posts={blogPosts} />
        </div>
      </section>

      <FAQAccordion
        faqs={blogFaqs}
        title="Health Blog &amp; Medical Guidance FAQs"
        subtitle="Important notes on how to use our educational articles alongside doctor consultations."
        eyebrow="Blog FAQ"
        sectionId="blog-faq"
        bgClassName="bg-[#F7FAFD]"
      />

      <RelatedPages currentPath="/blog" bgClassName="bg-white" />

      <FinalCTA />
    </>
  );
}
