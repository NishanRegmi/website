import { ImageResponse } from "next/og";

export const alt =
  "Nishan Regmi — Data Science, Artificial Intelligence and Research";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b1b16",
          color: "#f7f5ef",
          padding: "64px 72px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 620,
            height: 620,
            borderRadius: 9999,
            border: "1px solid rgba(247,245,239,0.12)",
            right: -180,
            top: -240,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 440,
            height: 440,
            borderRadius: 9999,
            border: "1px dashed rgba(247,245,239,0.1)",
            right: -90,
            top: -150,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 420,
            height: 420,
            borderRadius: 9999,
            background: "rgba(29,107,87,0.3)",
            filter: "blur(80px)",
            right: -30,
            bottom: -190,
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 9999,
                border: "1px solid rgba(247,245,239,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                letterSpacing: -1,
                color: "#f7f5ef",
              }}
            >
              NR
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 21, fontWeight: 600 }}>
                Nishan Regmi
              </div>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: 2.2,
                  color: "rgba(247,245,239,0.45)",
                  marginTop: 5,
                }}
              >
                DATA SCIENCE · AI RESEARCH
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              border: "1px solid rgba(247,245,239,0.16)",
              borderRadius: 9999,
              padding: "10px 17px",
              fontSize: 11,
              letterSpacing: 1.5,
              color: "rgba(247,245,239,0.6)",
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: 9999,
                background: "#7bceb1",
                display: "flex",
              }}
            />
            NEPAL · OPEN TO RESEARCH
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            position: "relative",
            marginTop: 12,
          }}
        >
          <div
            style={{
              fontSize: 16,
              letterSpacing: 3,
              color: "#7bceb1",
              marginBottom: 18,
            }}
          >
            PHYSICS → DATA SCIENCE → ARTIFICIAL INTELLIGENCE
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 88,
              lineHeight: 0.95,
              letterSpacing: -4,
              maxWidth: 920,
              fontWeight: 500,
            }}
          >
            <span>Building intelligent systems</span>
            <span style={{ color: "#7bceb1", marginLeft: 18, fontStyle: "italic" }}>
              with scientific rigour.
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(247,245,239,0.14)",
            paddingTop: 26,
            position: "relative",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            <div
              style={{
                fontSize: 11,
                letterSpacing: 2,
                color: "rgba(247,245,239,0.38)",
              }}
            >
              RESEARCH INTERESTS
            </div>
            <div style={{ display: "flex", gap: 22, fontSize: 17, color: "rgba(247,245,239,0.75)" }}>
              <span>Computer Vision</span>
              <span>·</span>
              <span>Scientific ML</span>
              <span>·</span>
              <span>AI Agents</span>
            </div>
          </div>
          <div style={{ fontSize: 16, color: "rgba(247,245,239,0.45)" }}>
            nishanregmi.com.np
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
