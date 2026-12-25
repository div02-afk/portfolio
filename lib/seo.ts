import { siteConfig } from "@/config/site";
import userData, { type Project } from "@/config/userData";
import { getAllExperiences, type ExperienceMetadata } from "@/lib/experience";
import type { Metadata } from "next";

export const absoluteUrl = (path = "/") =>
  new URL(path, siteConfig.url).toString();

export const experiencePath = (slug: string) => `/experience/${slug}`;

/**
 * Canonical + Open Graph tags for one page. Next replaces `openGraph` as a
 * whole between segments, so each page has to supply the full object.
 * Images come from the `opengraph-image.tsx` files.
 */
export function pageMetadata({
  path,
  title,
  description,
  type,
}: {
  path: string;
  title: string;
  description: string;
  type: "website" | "article";
}): Metadata {
  return {
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "en_US",
    },
  };
}

// --- Structured data (schema.org) ------------------------------------------

const PERSON_ID = absoluteUrl("/#person");
const WEBSITE_ID = absoluteUrl("/#website");

const personRef = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: siteConfig.name,
  url: absoluteUrl(),
};

/** "Nov 2025" -> "2025-11". Undefined for values like "Present". */
function toIsoMonth(value: string): string | undefined {
  const date = new Date(`1 ${value}`);
  if (Number.isNaN(date.valueOf())) return undefined;
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

/** Current jobs go under `worksFor`, past ones under `alumniOf`. */
function employment(experiences: ExperienceMetadata[]) {
  const isCurrent = (e: ExperienceMetadata) => e.endDate === "Present";
  const roles = (
    property: "worksFor" | "alumniOf",
    entries: ExperienceMetadata[],
  ) =>
    entries.length > 0
      ? entries.map((e) => ({
          "@type": "OrganizationRole",
          roleName: e.role,
          startDate: toIsoMonth(e.startDate),
          endDate: toIsoMonth(e.endDate),
          [property]: {
            "@type": "Organization",
            name: e.company,
            url: e.companyUrl,
          },
        }))
      : undefined;

  return {
    worksFor: roles("worksFor", experiences.filter(isCurrent)),
    alumniOf: roles("alumniOf", experiences.filter((e) => !isCurrent(e))),
  };
}

function projectNode(project: Project) {
  // Only claim authorship for repositories under Divyam's own account.
  const isOwnRepo = project.gitHubLink.startsWith(
    `${userData.personalInfo.github}/`,
  );

  return {
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.description,
    codeRepository: project.gitHubLink,
    url: project.Livelink ?? project.gitHubLink,
    image: project.imageSrc && absoluteUrl(project.imageSrc),
    keywords: project.tags.join(", "),
    [isOwnRepo ? "author" : "contributor"]: { "@id": PERSON_ID },
  };
}

export function homeJsonLd() {
  const { github, linkedIn, twitter } = userData.personalInfo;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: absoluteUrl(),
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": absoluteUrl("/#profile"),
        url: absoluteUrl(),
        name: siteConfig.title,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          ...personRef,
          alternateName: siteConfig.author.github,
          jobTitle: siteConfig.jobTitle,
          description: siteConfig.description,
          image: absoluteUrl("/pfp.jpg"),
          sameAs: [github, linkedIn, twitter],
          knowsAbout: siteConfig.knowsAbout,
          ...employment(getAllExperiences().map(({ metadata }) => metadata)),
        },
      },
      ...userData.projects.map(projectNode),
    ],
  };
}

export function experienceJsonLd(experience: ExperienceMetadata) {
  const url = absoluteUrl(experiencePath(experience.slug));
  const name = `${experience.role} at ${experience.company}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name,
        description: experience.summary,
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        about: { ...personRef, ...employment([experience]) },
        author: { "@id": PERSON_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: siteConfig.name,
            item: absoluteUrl(),
          },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}
