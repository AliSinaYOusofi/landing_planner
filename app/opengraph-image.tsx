import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Plotted – Plan your day. Actually finish it.";

export default function OgImage() {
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
          background: "#0d0d0d",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Amber glow */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "900px",
            height: "400px",
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(245,200,66,0.15) 0%, transparent 70%)",
          }}
        />

        {/* Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            border: "1px solid rgba(245,200,66,0.4)",
            borderRadius: "100px",
            padding: "6px 20px",
            marginBottom: "28px",
            color: "#f5c842",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          {/* Apple logo path from Font Awesome */}
          <svg viewBox="0 0 384 512" width="16" height="16" fill="#f5c842">
            <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
          </svg>
          iOS App
        </div>

        {/* App name */}
        <div
          style={{
            color: "#f5c842",
            fontSize: 100,
            fontWeight: 800,
            letterSpacing: "-4px",
            lineHeight: 1,
            marginBottom: "24px",
          }}
        >
          Plotted
        </div>

        {/* Tagline */}
        <div
          style={{
            color: "#f0f0f0",
            fontSize: 30,
            fontStyle: "italic",
            marginBottom: "16px",
          }}
        >
          "Plan your day. Actually finish it."
        </div>

        {/* Sub-copy */}
        <div
          style={{
            color: "#888",
            fontSize: 22,
            maxWidth: "600px",
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          A minimal daily planner for iPhone
        </div>
      </div>
    ),
    size
  );
}
