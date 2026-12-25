import { siteConfig } from "@/config/site";
import { ogImageSize, renderOgImage } from "@/lib/og-image";

export const alt = siteConfig.title;
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    title: "Backend systems and developer tools",
    subtitle: "Go, Rust, TypeScript, Node.js and React",
  });
}
