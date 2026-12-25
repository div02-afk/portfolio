import JsonLd from "@/components/json-ld";
import About from "@/components/sections/about";
import Experience from "@/components/sections/experience";
import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import Projects from "@/components/sections/projects";
import LinesBG from "@/components/ui/lines-bg";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { siteConfig } from "@/config/site";
import { homeJsonLd, pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: siteConfig.title,
  description: siteConfig.description,
  type: "website",
});

export default function Page() {
  return (
    <div className="flex flex-col h-full lg:max-w-4xl overflow-clip mx-auto">
      <JsonLd data={homeJsonLd()} />
      <ProgressiveBlur
        className="pointer-events-none z-[500] fixed bottom-0 w-full h-20"
        direction="bottom"
        blurIntensity={1}
      />
      <Header />
      <main className="flex flex-col">
        <About />
        <LinesBG />
        <Experience />
        <LinesBG />
        <Projects />
      </main>
      <LinesBG />
      <Footer />
    </div>
  );
}
