import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/config/site";
import { RF_RIBBON_PATHS, RF_VIEWBOX } from "@/lib/three/rfMonogramSvg";

export const alt = SITE_CONFIG.fullTitle;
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
          padding: "64px 72px",
          backgroundColor: "#07080B",
          backgroundImage:
            "radial-gradient(circle at 86% 12%, rgba(226,232,240,0.14), transparent 46%), radial-gradient(circle at 12% 88%, rgba(148,163,184,0.09), transparent 48%)",
          color: "#F4F4F5",
          fontFamily: "sans-serif",
        }}
      >
        {/* Header Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.18)",
                backgroundColor: "#111318",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="36"
                height="28"
                viewBox={`0 0 ${RF_VIEWBOX.width} ${RF_VIEWBOX.height}`}
              >
                <path d={RF_RIBBON_PATHS.rStem} fill="#A1A1AA" />
                <path d={RF_RIBBON_PATHS.fMidBar} fill="#D4D4D8" />
                <path d={RF_RIBBON_PATHS.rDiagonal} fill="#E4E4E7" />
                <path d={RF_RIBBON_PATHS.rBowl} fill="#F4F4F5" />
                <path d={RF_RIBBON_PATHS.fStem} fill="#D4D4D8" />
                <path d={RF_RIBBON_PATHS.fTopBar} fill="#FFFFFF" />
              </svg>
            </div>
            <span
              style={{
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              {SITE_CONFIG.brandName}
            </span>
          </div>

          <span
            style={{
              fontSize: "16px",
              color: "#A1A1AA",
              letterSpacing: "0.16em",
            }}
          >
            PORTFOLIO · BY {SITE_CONFIG.creatorName.toUpperCase()}
          </span>
        </div>

        {/* Konten Utama */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "920px",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            {SITE_CONFIG.fullTitle}
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#A1A1AA",
            }}
          >
            Landing page, undangan digital interaktif, toko produk digital, dan
            aplikasi web ringan dalam 1–5 hari.
          </div>
        </div>

        {/* Footer Meta */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#CBD5E1",
          }}
        >
          <span>1–5 Days Delivery · Non-Template · Mobile-First</span>
          <span style={{ color: "#71717A" }}>RF-{SITE_CONFIG.copyrightYear}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}