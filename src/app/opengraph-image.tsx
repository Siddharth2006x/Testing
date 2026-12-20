import { ImageResponse } from "next/og";

// Required by `output: "export"` — the card is rendered once at build time.
export const dynamic = "force-static";

export const alt = "Siddharth P — AI & Machine Learning Student. Beyond The Code.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social share card, generated at build time — no external image asset.
 * Obsidian ground, one warm golden light source, gold spent only on the mark
 * and the headline, exactly as on the site itself.
 */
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
            "linear-gradient(135deg, #050505 0%, #0b0906 46%, #151109 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -200,
            right: 40,
            width: 720,
            height: 720,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(217,169,40,0.42), transparent 70%)",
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
              border: "1px solid rgba(248,215,122,0.6)",
              background: "linear-gradient(135deg, #fbe7a4, #d9a928 62%, #a87f14)",
              color: "#050505",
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
              color: "#999999",
              textTransform: "uppercase",
            }}
          >
            Siddharth P
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 24,
              letterSpacing: 10,
              color: "#d9a928",
              textTransform: "uppercase",
            }}
          >
            AI &amp; ML Student · Software Developer
          </div>
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#ffffff",
              letterSpacing: -2,
            }}
          >
            Beyond The Code.
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              color: "#999999",
            }}
          >
            Turning ideas into intelligent solutions through code, creativity and
            technology.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#999999",
          }}
        >
          <span>Artificial Intelligence · Machine Learning · Automation</span>
          <span>Mettupalayam, Tamil Nadu</span>
        </div>
      </div>
    ),
    size,
  );
}
