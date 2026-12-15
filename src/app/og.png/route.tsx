import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PROFILE } from "@/lib/content";

export const dynamic = "force-static";

/** Share card at /og.png (a real .png file in the static export), rendered once at build time. */
export async function GET() {
  const photo = await readFile(join(process.cwd(), "src/assets/sandeep-256.png"));
  const src = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f4f5f7",
          color: "#0b0c0e",
          backgroundImage:
            "linear-gradient(rgba(11,12,14,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(11,12,14,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, letterSpacing: 3, color: "#5b616b" }}>
          <div style={{ width: 14, height: 14, background: "#2f4bff" }} />
          SOFTWARE ENGINEER · REACT · NEXT.JS · REACT NATIVE
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 760 }}>
            <div style={{ fontSize: 88, fontWeight: 800, lineHeight: 1, letterSpacing: -4, textTransform: "uppercase" }}>{PROFILE.name}</div>
            <div style={{ fontSize: 38, lineHeight: 1.25, color: "#30343b" }}>
              I build fast, reliable web &amp; mobile products.
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> */}
          <img src={src} width={240} height={240} alt="" style={{ borderRadius: 8, boxShadow: "14px 14px 0 #2f4bff" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#5b616b" }}>
          <span>sandeep-v1404.github.io</span>
          <span style={{ color: "#2f4bff" }}>3+ years · 57 open-source PRs</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
