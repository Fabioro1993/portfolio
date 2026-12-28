import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { ogImage } from "@/data/site";

export const alt = ogImage.alt;
export const size = { width: ogImage.width, height: ogImage.height };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        background: "#fdf8f0",
        color: "#25282d",
      }}
    >
      <div style={{ fontSize: 96, letterSpacing: -3 }}>{profile.name}</div>
      <div style={{ marginTop: 20, fontSize: 42 }}>{profile.hero.role.es}</div>
      <div
        style={{
          marginTop: 64,
          paddingTop: 36,
          borderTop: "4px solid #d95b12",
          fontSize: 32,
          color: "#5f5850",
        }}
      >
        Laravel · Java/Spring Boot · React/TypeScript · MySQL
      </div>
    </div>,
    size,
  );
}
