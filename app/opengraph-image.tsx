import { ImageResponse } from "next/og";

export const alt = "Primor Holding";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "#FAFAF7",
          color: "#1C1510",
        }}
      >
        <div style={{ fontSize: 120 }}>PRIMOR</div>
        <div style={{ fontSize: 48, color: "#765A2B" }}>HOLDING</div>
        <div style={{ fontSize: 36, marginTop: 48 }}>
          Prisma Point e L&apos;OR Parfum
        </div>
      </div>
    ),
    size,
  );
}
