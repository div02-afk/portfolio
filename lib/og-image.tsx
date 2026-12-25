import { siteConfig } from "@/config/site";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogImageSize = { width: 1200, height: 630 };

/** Social preview card, styled after the site's dark theme and dashed frame. */
export async function renderOgImage({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  const photo = await readFile(path.join(process.cwd(), "public", "pfp.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 48,
          background: "#09090b",
          color: "#fafafa",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 56,
            border: "2px dashed #3f3f46",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoSrc}
              alt=""
              width={112}
              height={112}
              style={{ borderRadius: 16, border: "1px solid #3f3f46" }}
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 36 }}>{siteConfig.name}</div>
              <div style={{ fontSize: 28, color: "#a1a1aa" }}>
                {siteConfig.jobTitle}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ fontSize: 60, lineHeight: 1.15 }}>{title}</div>
            <div style={{ fontSize: 30, lineHeight: 1.4, color: "#a1a1aa" }}>
              {subtitle}
            </div>
          </div>
          <div style={{ fontSize: 26, color: "#a1a1aa" }}>
            {new URL(siteConfig.url).host}
          </div>
        </div>
      </div>
    ),
    ogImageSize,
  );
}
