import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { visaBySlugParam } from "@/lib/visa-content";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const v = visaBySlugParam((await params).slug);
  const png = await readFile(path.join(process.cwd(), "public/brand/aerovy-logo-white.png"));
  const src = `data:image/png;base64,${png.toString("base64")}`;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#6B1E2E",
        color: "#fff",
        gap: 28,
      }}
    >
      <div
        style={{
          width: 200,
          height: 142,
          backgroundImage: `url(${src})`,
          backgroundSize: "100% 100%",
        }}
      />
      <div style={{ fontSize: 70, fontWeight: 700, textAlign: "center" }}>
        {`${v?.country ?? ""} visa for UAE residents`}
      </div>
      <div style={{ fontSize: 34, opacity: 0.85 }}>Aerovy Travels</div>
    </div>,
    size,
  );
}
