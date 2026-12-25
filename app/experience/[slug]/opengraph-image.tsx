import { siteConfig } from "@/config/site";
import { getAllExperiences, getExperienceBySlug } from "@/lib/experience";
import { ogImageSize, renderOgImage } from "@/lib/og-image";
import { notFound } from "next/navigation";

export const alt = `Work experience of ${siteConfig.name}`;
export const size = ogImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllExperiences().map(({ metadata }) => ({ slug: metadata.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experience = getExperienceBySlug(slug);
  if (!experience) notFound();

  const { role, company, startDate, endDate } = experience.metadata;
  return renderOgImage({
    title: `${role} at ${company}`,
    subtitle: `${startDate} – ${endDate}`,
  });
}
