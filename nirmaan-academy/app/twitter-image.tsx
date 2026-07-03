import { ImageResponse } from "next/og";

export const alt = "Nirmaan Academy | Engineering Classes in Ahmedabad";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #062b5b 0%, #0a3d7a 50%, #062b5b 100%)",
          color: "white",
          fontFamily: "system-ui",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            marginBottom: "16px",
          }}
        >
          <svg width="64" height="64" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="12" fill="#f59e0b" />
          </svg>
          <span style={{ fontSize: "56px", fontWeight: 800, letterSpacing: "-0.5px" }}>
            Nirmaan Academy
          </span>
        </div>
        <div
          style={{
            fontSize: "28px",
            fontWeight: 500,
            color: "#fbbf24",
            marginBottom: "24px",
            letterSpacing: "0.5px",
          }}
        >
          Engineering Classes in Ahmedabad
        </div>
        <div
          style={{
            display: "flex",
            gap: "48px",
            fontSize: "20px",
            color: "#93c5fd",
          }}
        >
          <span>2500+ Trained Students</span>
          <span>180+ Top Rankers</span>
          <span>4.9 Rating</span>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "32px",
            fontSize: "16px",
            color: "#60a5fa",
          }}
        >
          nirmaanacademy.com
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
