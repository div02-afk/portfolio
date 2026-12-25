import { siteConfig } from "@/config/site";
import userData from "@/config/userData";
import { getAllExperiences } from "@/lib/experience";
import { absoluteUrl, experiencePath } from "@/lib/seo";

export const dynamic = "force-static";

/** Plain-text summary of the site for AI assistants (https://llmstxt.org). */
export function GET() {
  const { email, github, linkedIn, twitter } = userData.personalInfo;

  const experience = getAllExperiences().map(({ metadata: m }) => {
    const url = absoluteUrl(experiencePath(m.slug));
    const summary = m.summary ? ` ${m.summary}` : "";
    return `- [${m.role} at ${m.company}](${url}): ${m.startDate} – ${m.endDate}.${summary}`;
  });

  const projects = userData.projects.map((p) => {
    const live = p.Livelink ? ` Live: ${p.Livelink}` : "";
    return `- [${p.title}](${p.gitHubLink}): ${p.description} (${p.tags.join(", ")})${live}`;
  });

  const body = [
    `# ${siteConfig.name}`,
    `> ${siteConfig.description}`,
    `This is the website of the ${siteConfig.name} who is "${siteConfig.author.github}" on GitHub.`,
    `Skills: ${siteConfig.knowsAbout.join(", ")}.`,
    `## Experience`,
    experience.join("\n"),
    `## Projects`,
    projects.join("\n"),
    `## Contact`,
    [
      `- Email: ${email}`,
      `- [GitHub](${github})`,
      `- [LinkedIn](${linkedIn})`,
      `- [X](${twitter})`,
    ].join("\n"),
  ].join("\n\n");

  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
