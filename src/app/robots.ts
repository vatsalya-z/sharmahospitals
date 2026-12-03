import type { MetadataRoute } from "next";
import { hospitalInfo } from "@/data/hospital";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${hospitalInfo.siteUrl}/sitemap.xml`,
  };
}
