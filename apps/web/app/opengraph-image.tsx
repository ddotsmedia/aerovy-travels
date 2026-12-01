import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Aerovy Travels - Flights & Travel, Abu Dhabi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const png = await readFile(path.join(process.cwd(), "public/brand/aerovy-logo-white.png"));
  const src = `data:image/png;base64,${png.toString("base64")}`;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#6B1E2E",
      }}
    >
      <div
        style={{
          width: 620,
          height: 441,
          backgroundImage: `url(${src})`,
          backgroundSize: "100% 100%",
        }}
      />
    </div>,
    size,
  );
}
