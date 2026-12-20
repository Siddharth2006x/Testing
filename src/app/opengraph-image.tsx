import { ImageResponse } from "next/og";

// Required by `output: "export"` — the card is rendered once at build time.
export const dynamic = "force-static";

export const alt = "Siddharth — AI & Machine Learning Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card, generated at build time — no external image asset. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "linear-gradient(135deg, #02040b 0%, #071022 45%, #0a1730 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -180,
            left: 120,
            width: 700,
            height: 700,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(47,123,255,0.45), transparent 70%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 62,
              height: 62,
              borderRadius: 18,
              border: "1px solid rgba(56,225,255,0.45)",
              background: "linear-gradient(135deg, #2f7bff, #38e1ff)",
              color: "#ffffff",
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            S
          </div>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 8,
              color: "#8ea6c8",
              textTransform: "uppercase",
            }}
          >
            Siddharth
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 10,
              color: "#38e1ff",
              textTransform: "uppercase",
            }}
          >
            AI &amp; ML Student
          </div>
          <div
            style={{
              fontSize: 86,
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#ffffff",
              letterSpacing: -2,
            }}
          >
            Engineering Intelligence.
          </div>
          <div
            style={{
              fontSize: 86,
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#79aeff",
              letterSpacing: -2,
            }}
          >
            Building the Future.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#8ea6c8",
          }}
        >
          <span>Artificial Intelligence · Machine Learning · Software</span>
          <span>Mettupalayam, Tamil Nadu</span>
        </div>
      </div>
    ),
    size,
  );
}
