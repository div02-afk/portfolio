export const siteConfig = {
  name: "Divyam Sharma",
  title: "Divyam Sharma | Software Engineer",
  jobTitle: "Software Engineer",
  description:
    "Divyam Sharma is a Software Dev Engineer - Test (SDET) at Amazon, focused on backend systems and developer tools. Previously interned at Mastercard and Lumyst.",
  // Production origin. Canonicals, sitemap and structured data build on it.
  url: "https://divyamsharma.vercel.app",
  knowsAbout: [
    "Backend development",
    "Distributed systems",
    "Performance optimization",
    "Go",
    "Rust",
    "TypeScript",
    "Node.js",
    "React",
    "Spring Boot",
    "PostgreSQL",
    "Redis",
  ],

  // Personal Information
  author: {
    name: "Divyam Sharma",
    email: "divyam.7379@gmail.com",
    twitter: "@DivyamsSharma",
    github: "div02-afk",
    linkedin: "sharma-divyam",
  },

  // Leave empty objects or comment out sections you don't want to use
  // analytics: {
  //   // Umami Analytics
  //   umami: {
  //     websiteId: process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID,
  //     url: process.env.NEXT_PUBLIC_UMAMI_URL,
  //   },
  //   // Microsoft Clarity
  //   clarity: {
  //     projectId: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID,
  //   },
  // },
} as const;

export type SiteConfig = typeof siteConfig;
