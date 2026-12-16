import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

/** Generate robots.txt directives and point search crawlers to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/account/", "/login", "/api/", "/certificates/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
