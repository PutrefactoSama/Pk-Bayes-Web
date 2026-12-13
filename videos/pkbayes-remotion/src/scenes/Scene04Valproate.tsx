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

export const Scene04Valproate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const steadyDraw = 1000 * (1 - interpolate(frame, [1.0 * fps, 5.0 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  }));

  const dropDraw = 600 * (1 - interpolate(frame, [5.8 * fps, 9.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  }));

  const alarmOpacity = interpolate(frame, [6.4 * fps, 7.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
      <Audio src={staticFile("audio/scene04.mp3")} from={8} />

      {/* Header */}
      <Interactive.Div
        name="Valproate Header"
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
              backgroundColor: "#6d28d9",
              borderRadius: 9999,
              padding: "8px 20px",
            }}
          >
            NUEVO FÁRMACO · ÁCIDO VALPROICO (ORAL / IV)
          </span>
          <span style={{ fontFamily: monoFont, fontSize: 18, fontWeight: 700, color: "#6d28d9" }}>
            1C BATEMAN · CL/F Y V/F · ESCUDO CARBAPENÉMICO
          </span>
        </div>
        <span style={{ fontFamily: monoFont, fontSize: 18, color: "#59595e" }}>04 / 06</span>
      </Interactive.Div>

      {/* Headline */}
      <Interactive.Div
        name="Valproate Headline"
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
          Covariable de albúmina y <span style={{ color: "#6d28d9" }}>alarma crítica</span> ante carbapenémicos.
        </div>
      </Interactive.Div>

      {/* Main Split */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.25fr 0.75fr",
          gap: 32,
          flex: 1,
          marginTop: 26,
        }}
      >
        {/* Left: Bateman Curve + Carbapenem Drop */}
        <Interactive.Div
          name="Valproate Curve Panel"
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
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: displayFont, fontSize: 26, fontWeight: 700, color: "#1d1d1f" }}>
              Perfil 1C Bateman · Rango ILAE 50 - 100 mg/L
            </span>
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 16,
                fontWeight: 700,
                color: "#6d28d9",
                backgroundColor: "#f5f3ff",
                border: "1px solid #ddd6fe",
                borderRadius: 9999,
                padding: "6px 16px",
              }}
            >
              ORAL · BOLO IV · INFUSIÓN IV
            </span>
          </div>

          <svg viewBox="0 0 880 320" style={{ width: "100%", height: 320 }}>
            {/* ILAE Target Band 50-100 mg/L */}
            <rect x="48" y="64" width="796" height="104" fill="#f5f3ff" rx="8" />
            <line x1="48" y1="64" x2="844" y2="64" stroke="#6d28d9" strokeDasharray="5 5" strokeWidth="2" />
            <line x1="48" y1="168" x2="844" y2="168" stroke="#6d28d9" strokeDasharray="5 5" strokeWidth="2" />
            <text x="832" y="92" fill="#6d28d9" fontSize="16" fontFamily={monoFont} fontWeight="700" textAnchor="end">
              DIANA ILAE: 50 - 100 mg/L
            </text>

            {/* Axes */}
            <line x1="48" y1="288" x2="844" y2="288" stroke="#d2d2d7" strokeWidth="2" />
            <line x1="48" y1="24" x2="48" y2="288" stroke="#d2d2d7" strokeWidth="2" />

            {/* Normal Steady-State Curve (Violet) */}
            <path
              d="M 48,142 C 110,96 165,112 224,136 C 284,96 340,112 400,136 C 460,96 516,112 576,136 C 636,96 692,112 752,136 L 844,128"
              fill="none"
              stroke="#6d28d9"
              strokeWidth="5.5"
              strokeDasharray="1000"
              strokeDashoffset={steadyDraw}
              strokeLinecap="round"
            />

            {/* Carbapenem Precipitous Drop (Crimson dashed) */}
            <path
              d="M 400,136 C 455,198 535,244 650,258 L 844,264"
              fill="none"
              stroke="#c00000"
              strokeWidth="5.5"
              strokeDasharray="600"
              strokeDashoffset={dropDraw}
              strokeLinecap="round"
            />

            {/* Meropenem Marker */}
            <g opacity={alarmOpacity}>
              <line x1="400" y1="36" x2="400" y2="288" stroke="#c00000" strokeDasharray="4 4" strokeWidth="2" />
              <rect x="424" y="182" width="408" height="64" rx="14" fill="#fef2f2" stroke="#fecaca" strokeWidth="2" />
              <text x="628" y="210" fill="#c00000" fontSize="17" fontFamily={monoFont} fontWeight="800" textAnchor="middle">
                MEROPENEM: -60% A -90% EN &lt;24h
              </text>
              <text x="628" y="234" fill="#7f1d1d" fontSize="15" fontFamily={bodyFont} fontWeight="600" textAnchor="middle">
                Escalar la dosis NO revierte la interacción (Wu 2016)
              </text>
            </g>

            <text x="48" y="312" fill="#59595e" fontSize="15" fontFamily={monoFont}>0h</text>
            <text x="400" y="312" fill="#c00000" fontSize="15" fontFamily={monoFont} fontWeight="700">Inicio Carbapenémico</text>
            <text x="800" y="312" fill="#59595e" fontSize="15" fontFamily={monoFont}>+24h</text>
          </svg>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div style={{ backgroundColor: "#fafafc", border: "1px solid #e0e0e0", borderRadius: 16, padding: "14px 18px" }}>
              <div style={{ fontFamily: monoFont, fontSize: 15, fontWeight: 700, color: "#6d28d9" }}>ALBÚMINA (ZHANG 2024)</div>
              <div style={{ fontFamily: monoFont, fontSize: 22, fontWeight: 800, color: "#1d1d1f", marginTop: 4 }}>CL/F ∝ (ALB / 4.0)^-0.873</div>
            </div>
            <div style={{ backgroundColor: "#fafafc", border: "1px solid #e0e0e0", borderRadius: 16, padding: "14px 18px" }}>
              <div style={{ fontFamily: monoFont, fontSize: 15, fontWeight: 700, color: "#0066cc" }}>PEDIATRÍA E INDUCTORES</div>
              <div style={{ fontFamily: monoFont, fontSize: 22, fontWeight: 800, color: "#1d1d1f", marginTop: 4 }}>Rampa 1.8x → 1.0x · Ind. 1.5x</div>
            </div>
          </div>
        </Interactive.Div>

        {/* Right: Critical Safety Alarm + Institutional Shield */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Interactive.Div
            name="Carbapenem Alarm Card"
            style={{
              backgroundColor: "#fef2f2",
              border: "2px solid #fecaca",
              borderRadius: 24,
              padding: 28,
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontFamily: monoFont, fontSize: 16, fontWeight: 800, color: "#c00000" }}>
                REVISIÓN OBLIGATORIA DE COMEDICACIÓN
              </div>
              <div style={{ fontFamily: displayFont, fontSize: 30, fontWeight: 800, color: "#7f1d1d", marginTop: 8, lineHeight: 1.18 }}>
                Escudo Clínico ante Carbapenémicos
              </div>
              <div style={{ fontSize: 20, color: "#7f1d1d", marginTop: 12, lineHeight: 1.45 }}>
                Detecta meropenem, ertapenem, imipenem o doripenem y advierte de inmediato evitar escaladas fútiles de dosis.
              </div>
            </div>
            <div style={{ fontFamily: monoFont, fontSize: 16, fontWeight: 700, color: "#c00000", backgroundColor: "#ffffff", borderRadius: 12, padding: "10px 14px", border: "1px solid #fecaca" }}>
              Sin falsos avisos de fracción libre
            </div>
          </Interactive.Div>

          <Interactive.Div
            name="Prior Protection Card"
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e0e0e0",
              borderRadius: 24,
              padding: 28,
              flex: 0.9,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div style={{ fontFamily: monoFont, fontSize: 16, fontWeight: 700, color: "#047857" }}>
              INTEGRIDAD DEL APRENDIZAJE LOCAL
            </div>
            <div style={{ fontFamily: displayFont, fontSize: 28, fontWeight: 800, color: "#1d1d1f", marginTop: 8, lineHeight: 1.2 }}>
              Exclusión automática en aprendizaje y desempeño
            </div>
            <div style={{ fontSize: 19, color: "#424245", marginTop: 10, lineHeight: 1.45 }}>
              Los episodios con carbapenémico nunca contaminan el CL/F ni el desempeño institucional del hospital.
            </div>
          </Interactive.Div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
