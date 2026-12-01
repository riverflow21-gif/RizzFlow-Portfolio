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
          backgroundColor: "#04070F",
          backgroundImage:
            "radial-gradient(circle at 84% 12%, rgba(37,99,235,0.26), transparent 46%), radial-gradient(circle at 12% 88%, rgba(59,130,246,0.16), transparent 48%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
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
                border: "1px solid rgba(59,130,246,0.35)",
                backgroundColor: "#0B1326",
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
                <path d={RF_RIBBON_PATHS.rStem} fill="#94A3B8" />
                <path d={RF_RIBBON_PATHS.fMidBar} fill="#38BDF8" />
                <path d={RF_RIBBON_PATHS.rDiagonal} fill="#E2E8F0" />
                <path d={RF_RIBBON_PATHS.rBowl} fill="#F8FAFC" />
                <path d={RF_RIBBON_PATHS.fStem} fill="#60A5FA" />
                <path d={RF_RIBBON_PATHS.fTopBar} fill="#7DD3FC" />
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
              color: "#60A5FA",
              letterSpacing: "0.16em",
            }}
          >
            {`PORTFOLIO · BY ${SITE_CONFIG.creatorName.toUpperCase()}`}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "920px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            <span style={{ color: "#F8FAFC" }}>
              {`${SITE_CONFIG.brandName} —`}
            </span>
            <span style={{ color: "#3B82F6" }}>Micro Web App Builder</span>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#94A3B8",
            }}
          >
            Landing page, undangan digital interaktif, toko produk digital, dan
            aplikasi web ringan dalam 1–5 hari.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148,163,184,0.18)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#CBD5E1",
          }}
        >
          <span>1–5 Days Delivery · Non-Template · Mobile Friendly</span>
          <span style={{ color: "#64748B" }}>
            {`RF-${SITE_CONFIG.copyrightYear}`}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}