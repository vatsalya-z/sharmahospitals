import type { Metadata } from "next";
import { hospitalInfo, associatedDoctors } from "@/data/hospital";
import type { BlogPost, FAQItem } from "@/types";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
  publishedTime,
  image = "/images/gallery/hospital-main-exterior-signboard.png",
}: PageMetadataOptions): Metadata {
  const canonicalUrl = `${hospitalInfo.siteUrl}${path}`;
  const defaultKeywords = [
    "Sharma Children And Maternity Hospital",
    "Maternity Hospital in Amravati",
    "Children's Hospital in Amravati",
    "Gynecologist in Amravati",
    "Obstetrician in Amravati",
    "Women's Healthcare in Amravati",
    "Child Healthcare in Amravati",
    "Rajapeth Amravati Hospital",
  ];

  return {
    title,
    description,
    keywords: Array.from(new Set([...defaultKeywords, ...keywords])),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: hospitalInfo.name,
      locale: "en_IN",
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: `${hospitalInfo.siteUrl}${image}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${hospitalInfo.siteUrl}${image}`],
    },
  };
}

export function getHospitalJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Hospital",
    name: hospitalInfo.name,
    url: hospitalInfo.siteUrl,
    telephone: hospitalInfo.phone.raw,
    address: {
      "@type": "PostalAddress",
      streetAddress: hospitalInfo.address.street,
      addressLocality: hospitalInfo.address.city,
      addressRegion: hospitalInfo.address.state,
      postalCode: hospitalInfo.address.postalCode,
      addressCountry: "IN",
    },
    medicalSpecialty: [
      "Obstetrics",
      "Gynecology",
      "Pediatrics",
    ],
    hasMap: hospitalInfo.maps.directionsUrl,
  };
}

export function getPhysicianJsonLd() {
  const doctor = associatedDoctors[0];
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.name,
    medicalSpecialty: ["Obstetrics", "Gynecology"],
    worksFor: {
      "@type": "Hospital",
      name: hospitalInfo.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: hospitalInfo.address.street,
        addressLocality: hospitalInfo.address.city,
        addressRegion: hospitalInfo.address.state,
        postalCode: hospitalInfo.address.postalCode,
        addressCountry: "IN",
      },
      telephone: hospitalInfo.phone.raw,
    },
  };
}

export function getBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${hospitalInfo.siteUrl}${item.path}`,
    })),
  };
}

export function getFaqJsonLd(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: hospitalInfo.name,
    url: hospitalInfo.siteUrl,
    inLanguage: "en-IN",
    publisher: {
      "@type": "Hospital",
      name: hospitalInfo.name,
      url: hospitalInfo.siteUrl,
    },
  };
}

export function getArticleJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${hospitalInfo.siteUrl}${post.image}`,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: hospitalInfo.name,
    },
    publisher: {
      "@type": "Organization",
      name: hospitalInfo.name,
      url: hospitalInfo.siteUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${hospitalInfo.siteUrl}/blog/${post.slug}`,
    },
  };
}
