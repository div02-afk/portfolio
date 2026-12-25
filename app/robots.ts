import { absoluteUrl } from "@/lib/seo";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    // One open group covers search engines and AI crawlers alike.
    // /ingest is the PostHog proxy, not content.
    rules: { userAgent: "*", allow: "/", disallow: "/ingest/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
