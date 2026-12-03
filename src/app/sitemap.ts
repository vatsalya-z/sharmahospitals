import type { MetadataRoute } from "next";
import { hospitalInfo } from "@/data/hospital";
import { blogPosts } from "@/data/blogs";
import { medicalServices } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/doctors",
    "/services",
    "/blog",
    "/gallery",
    "/contact",
    "/privacy-policy",
  ].map((route) => ({
    url: `${hospitalInfo.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = medicalServices.map((service) => ({
    url: `${hospitalInfo.siteUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${hospitalInfo.siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
