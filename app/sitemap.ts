import { getAllExperiences } from "@/lib/experience";
import { absoluteUrl, experiencePath } from "@/lib/seo";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl() },
    ...getAllExperiences().map(({ metadata }) => ({
      url: absoluteUrl(experiencePath(metadata.slug)),
    })),
  ];
}
