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
