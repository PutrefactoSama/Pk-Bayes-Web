import React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { bodyFont, displayFont, monoFont } from "../fonts";

export const Scene02Vancomycin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const priorDraw = 1050 * (1 - interpolate(frame, [0.8 * fps, 4.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  }));

  const mapDraw = 1050 * (1 - interpolate(frame, [4.6 * fps, 9.0 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  }));

  const tdmOpacity = interpolate(frame, [3.6 * fps, 4.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const aucNumber = Math.round(
    interpolate(frame, [5.5 * fps, 8.8 * fps], [312, 485], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    })
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f5f5f7",
        fontFamily: bodyFont,
        padding: "76px 104px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Audio src={staticFile("audio/scene02.mp3")} from={8} />

      {/* Header */}
      <Interactive.Div
        name="Vanco Header"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: interpolate(frame, [0, 0.6 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 18,
              fontWeight: 700,
              color: "#ffffff",
              backgroundColor: "#0066cc",
              borderRadius: 9999,
              padding: "8px 20px",
            }}
          >
            FÁRMACO 01 · VANCOMICINA IV
          </span>
          <span style={{ fontFamily: monoFont, fontSize: 18, fontWeight: 600, color: "#424245" }}>
            5 MODELOS BICOMPARTIMENTALES · THOMSON TABLA 2
          </span>
        </div>
        <span style={{ fontFamily: monoFont, fontSize: 18, color: "#59595e" }}>02 / 06</span>
      </Interactive.Div>

      {/* Main Title */}
      <Interactive.Div
        name="Vanco Headline"
        style={{
          marginTop: 14,
          opacity: interpolate(frame, [0.3 * fps, 1.1 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.3 * fps, 1.1 * fps], ["0px 22px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 64,
            fontWeight: 800,
            color: "#1d1d1f",
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
          }}
        >
          Dato renal real obligatorio. <span style={{ color: "#0066cc" }}>Estado estacionario 2C exacto.</span>
        </div>
      </Interactive.Div>

      {/* Main Workstation Card */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.35fr 0.65fr",
          gap: 32,
          flex: 1,
          marginTop: 26,
          alignItems: "stretch",
        }}
      >
        {/* Left: Animated MAP Convergence Chart */}
        <Interactive.Div
          name="Vanco Curve Panel"
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e0e0e0",
            borderRadius: 24,
            padding: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
            <span style={{ fontFamily: displayFont, fontSize: 24, fontWeight: 700, color: "#1d1d1f" }}>
              Convergencia Bayesiana MAP · CL(t) por Tramos
            </span>
            <div style={{ display: "flex", gap: 16, fontFamily: monoFont, fontSize: 15, whiteSpace: "nowrap" }}>
              <span style={{ color: "#0066cc", fontWeight: 700 }}>--- Prior 2C</span>
              <span style={{ color: "#c00000", fontWeight: 700 }}>● TDM 15.2</span>
              <span style={{ color: "#047857", fontWeight: 700 }}>━━ MAP</span>
            </div>
          </div>

          <svg viewBox="0 0 920 340" style={{ width: "100%", height: 340, marginTop: 10 }}>
            {/* Target Corridor 15-20 mg/L */}
            <rect x="52" y="132" width="840" height="72" fill="#ecfdf5" rx="6" />
            <line x1="52" y1="132" x2="892" y2="132" stroke="#047857" strokeDasharray="5 5" strokeWidth="2" />
            <line x1="52" y1="204" x2="892" y2="204" stroke="#047857" strokeDasharray="5 5" strokeWidth="2" />
            <rect x="462" y="16" width="430" height="32" rx="16" fill="#ecfdf5" stroke="#a7f3d0" />
            <text x="677" y="37" fill="#047857" fontSize="15" fontFamily={monoFont} fontWeight="700" textAnchor="middle">
              VALLE OBJETIVO 15 - 20 mg/L · AUC24 400 - 600
            </text>

            {/* Axes */}
            <line x1="52" y1="304" x2="892" y2="304" stroke="#d2d2d7" strokeWidth="2" />
            <line x1="52" y1="24" x2="52" y2="304" stroke="#d2d2d7" strokeWidth="2" />

            {/* Prior Curve (dashed blue) */}
            <path
              d="M 52,296 C 92,68 130,66 196,176 C 248,248 286,262 316,266 C 356,64 396,62 462,174 C 514,244 552,258 582,262 C 622,60 662,58 728,172 C 780,242 824,256 892,260"
              fill="none"
              stroke="#0066cc"
              strokeWidth="3.5"
              strokeDasharray="10 8"
              strokeOpacity="0.6"
              strokeDashoffset={priorDraw}
            />

            {/* Posterior MAP Curve (solid emerald) */}
            <path
              d="M 52,296 C 92,82 132,78 198,146 C 248,190 286,198 316,200 C 356,66 396,64 462,136 C 514,178 552,188 582,190 C 622,58 662,56 728,132 C 780,174 824,184 892,186"
              fill="none"
              stroke="#047857"
              strokeWidth="5.5"
              strokeDasharray="1050"
              strokeDashoffset={mapDraw}
              strokeLinecap="round"
            />

            {/* Measured TDM Sample Point */}
            <g opacity={tdmOpacity}>
              <circle cx="316" cy="198" r="10" fill="#c00000" stroke="#ffffff" strokeWidth="4" />
              <rect x="242" y="218" width="148" height="32" rx="16" fill="#fef2f2" stroke="#fecaca" />
              <text x="316" y="239" fill="#c00000" fontSize="15" fontFamily={monoFont} fontWeight="700" textAnchor="middle">
                TDM: 15.2 mg/L
              </text>
            </g>

            {/* X Ticks */}
            <text x="52" y="330" fill="#59595e" fontSize="16" fontFamily={monoFont}>0h</text>
            <text x="316" y="330" fill="#59595e" fontSize="16" fontFamily={monoFont}>12h</text>
            <text x="582" y="330" fill="#59595e" fontSize="16" fontFamily={monoFont}>24h</text>
            <text x="860" y="330" fill="#047857" fontSize="16" fontFamily={monoFont} fontWeight="700">48h (Css)</text>
          </svg>

          {/* Renal Modes Strip */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <span style={{ fontFamily: monoFont, fontSize: 16, fontWeight: 700, color: "#0066cc", backgroundColor: "#eff6ff", borderRadius: 9999, padding: "8px 18px" }}>
              Paso 1: Creatinina real obligatoria
            </span>
            <span style={{ fontFamily: monoFont, fontSize: 16, fontWeight: 700, color: "#424245", backgroundColor: "#f5f5f7", borderRadius: 9999, padding: "8px 18px" }}>
              Hemodiálisis y TRR Continua (Efluente)
            </span>
            <span style={{ fontFamily: monoFont, fontSize: 16, fontWeight: 700, color: "#047857", backgroundColor: "#ecfdf5", borderRadius: 9999, padding: "8px 18px" }}>
              Solo infusión IV · Sin imputar 1.0 mg/dL
            </span>
          </div>
        </Interactive.Div>

        {/* Right: KPI Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Interactive.Div
            name="AUC24 KPI Card"
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e0e0e0",
              borderRadius: 24,
              padding: 28,
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div style={{ fontFamily: monoFont, fontSize: 17, color: "#59595e", fontWeight: 700 }}>
              AUC24 ESTADO ESTACIONARIO
            </div>
            <div style={{ fontFamily: monoFont, fontSize: 68, fontWeight: 800, color: "#0066cc", marginTop: 6 }}>
              {aucNumber}
            </div>
            <div style={{ fontFamily: monoFont, fontSize: 20, color: "#047857", fontWeight: 700 }}>
              mg·h/L · EN META (400-600)
            </div>
          </Interactive.Div>

          <Interactive.Div
            name="5 Models List Card"
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e0e0e0",
              borderRadius: 24,
              padding: 28,
              flex: 1.1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontFamily: monoFont, fontSize: 17, color: "#1d1d1f", fontWeight: 700 }}>
              5 MODELOS 2C SELECCIONABLES
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 22, color: "#424245", fontWeight: 600 }}>
              <div>1. Institucional VFG (5 estratos)</div>
              <div>2. Goti et al. (2018) · UCI y HD</div>
              <div>3. Thomson et al. (2009) · Tabla 2</div>
              <div>4. Rodvold (1988) · 5. Yamamoto (2009)</div>
            </div>
          </Interactive.Div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
