import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { bodyFont, displayFont, monoFont } from "../fonts";

export const Scene01Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const curveProgress = interpolate(frame, [1.8 * fps, 7.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const toxicDashOffset = 920 * (1 - curveProgress);
  const optimalDashOffset = 920 * (1 - interpolate(frame, [4.2 * fps, 9.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  }));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#ffffff",
        fontFamily: bodyFont,
        padding: "80px 104px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Audio src={staticFile("audio/scene01.mp3")} from={8} />

      {/* Top Institutional Bar */}
      <Interactive.Div
        name="Brand Header"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: interpolate(frame, [0, 0.7 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Img
            name="PK-Bayes Logo"
            src={staticFile("img/logo-icon-256.png")}
            style={{ width: 58, height: 58, borderRadius: 14 }}
          />
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  fontFamily: displayFont,
                  fontSize: 34,
                  fontWeight: 800,
                  color: "#1d1d1f",
                  letterSpacing: "-0.02em",
                }}
              >
                PK-Bayes
              </span>
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#0066cc",
                  backgroundColor: "#eff6ff",
                  border: "1px solid #bfdbfe",
                  borderRadius: 9999,
                  padding: "5px 16px",
                }}
              >
                CDSS v3.5
              </span>
            </div>
            <div
              style={{
                fontFamily: monoFont,
                fontSize: 15,
                color: "#59595e",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginTop: 2,
              }}
            >
              Precision Dosing &amp; Clinical Pharmacometrics
            </div>
          </div>
        </div>

        <div
          style={{
            fontFamily: monoFont,
            fontSize: 18,
            fontWeight: 600,
            color: "#424245",
            backgroundColor: "#f5f5f7",
            border: "1px solid #e0e0e0",
            borderRadius: 9999,
            padding: "10px 22px",
          }}
        >
          01 / 06 · LA ILUSIÓN DE LA DOSIS FIJA
        </div>
      </Interactive.Div>

      {/* Main Split Content */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.05fr 0.95fr",
          gap: 64,
          alignItems: "center",
          flex: 1,
          marginTop: 28,
        }}
      >
        {/* Left Copy */}
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <Interactive.Div
            name="Opening Pill"
            style={{
              alignSelf: "flex-start",
              fontFamily: monoFont,
              fontSize: 19,
              fontWeight: 700,
              color: "#0066cc",
              backgroundColor: "#f5f5f7",
              border: "1px solid #e0e0e0",
              borderRadius: 9999,
              padding: "10px 22px",
              opacity: interpolate(frame, [0.3 * fps, 1.0 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: interpolate(frame, [0.3 * fps, 1.0 * fps], ["0px 18px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          >
            VANCOMICINA · FENITOÍNA · ÁCIDO VALPROICO
          </Interactive.Div>

          <Interactive.Div
            name="Hero Headline"
            style={{
              fontFamily: displayFont,
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#1d1d1f",
              opacity: interpolate(frame, [0.6 * fps, 1.4 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: interpolate(frame, [0.6 * fps, 1.4 * fps], ["0px 28px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          >
            La dosis estándar trata al <span style={{ color: "#0066cc" }}>promedio.</span>
          </Interactive.Div>

          <Interactive.Div
            name="Hero Subheadline"
            style={{
              fontSize: 34,
              lineHeight: 1.4,
              color: "#424245",
              fontWeight: 500,
              opacity: interpolate(frame, [1.5 * fps, 2.4 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: interpolate(frame, [1.5 * fps, 2.4 * fps], ["0px 20px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          >
            En UCI y neurología, ningún paciente es el promedio. PK-Bayes individualiza cada pauta con inferencia bayesiana MAP.
          </Interactive.Div>
        </div>

        {/* Right Kinetic Divergence Apple Card */}
        <Interactive.Div
          name="Divergence Visual Card"
          style={{
            backgroundColor: "#f5f5f7",
            border: "1px solid #e0e0e0",
            borderRadius: 28,
            padding: 36,
            opacity: interpolate(frame, [1.0 * fps, 1.9 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [1.0 * fps, 1.9 * fps], [0.95, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 200 }),
              output: "perceptual-scale",
            }),
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 18,
                fontWeight: 700,
                color: "#1d1d1f",
              }}
            >
              DIVERGENCIA FARMACOCINÉTICA EN UCI
            </span>
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 16,
                fontWeight: 700,
                color: "#047857",
                backgroundColor: "#ecfdf5",
                border: "1px solid #a7f3d0",
                borderRadius: 9999,
                padding: "6px 14px",
              }}
            >
              10 MODELOS POPPK
            </span>
          </div>

          <div
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e0e0e0",
              borderRadius: 20,
              padding: 24,
            }}
          >
            <svg viewBox="0 0 700 340" style={{ width: "100%", height: 320 }}>
              {/* Toxic zone */}
              <rect x="44" y="20" width="632" height="90" fill="#fef2f2" rx="8" />
              <line x1="44" y1="110" x2="676" y2="110" stroke="#c00000" strokeDasharray="6 6" strokeWidth="2" />
              <text x="664" y="48" fill="#c00000" fontSize="16" fontFamily={monoFont} fontWeight="700" textAnchor="end">
                ZONA TÓXICA (SOBREEXPOSICIÓN)
              </text>

              {/* Target zone */}
              <rect x="44" y="114" width="632" height="106" fill="#ecfdf5" rx="8" />
              <line x1="44" y1="220" x2="676" y2="220" stroke="#047857" strokeDasharray="6 6" strokeWidth="2" />
              <text x="664" y="142" fill="#047857" fontSize="16" fontFamily={monoFont} fontWeight="700" textAnchor="end">
                VENTANA TERAPÉUTICA DIANA
              </text>

              {/* Subtherapeutic zone */}
              <rect x="44" y="224" width="632" height="84" fill="#fffbeb" rx="8" />
              <text x="664" y="294" fill="#9a4d00" fontSize="16" fontFamily={monoFont} fontWeight="700" textAnchor="end">
                FALLO TERAPÉUTICO (SUBDOSIFICACIÓN)
              </text>

              {/* Axes */}
              <line x1="44" y1="312" x2="676" y2="312" stroke="#d2d2d7" strokeWidth="2" />
              <line x1="44" y1="20" x2="44" y2="312" stroke="#d2d2d7" strokeWidth="2" />

              {/* Standard Fixed Dose Overshoot (Crimson dashed) */}
              <path
                d="M 44,300 C 110,95 160,82 230,118 C 300,60 360,46 430,80 C 500,36 560,30 676,58"
                fill="none"
                stroke="#c00000"
                strokeWidth="4.5"
                strokeDasharray="920"
                strokeDashoffset={toxicDashOffset}
                strokeLinecap="round"
              />

              {/* Standard Fixed Dose Undershoot (Amber dashed) */}
              <path
                d="M 44,300 C 110,232 165,246 230,278 C 300,235 365,250 430,282 C 500,238 565,252 676,276"
                fill="none"
                stroke="#9a4d00"
                strokeWidth="4"
                strokeDasharray="920"
                strokeDashoffset={toxicDashOffset}
                strokeLinecap="round"
              />

              {/* PK-Bayes Individualized Curve (Action Blue -> Emerald) */}
              <path
                d="M 44,300 C 105,136 160,148 230,192 C 300,132 365,144 430,188 C 500,130 565,142 676,184"
                fill="none"
                stroke="#0066cc"
                strokeWidth="6"
                strokeDasharray="920"
                strokeDashoffset={optimalDashOffset}
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 14,
              marginTop: 20,
            }}
          >
            <div style={{ backgroundColor: "#ffffff", border: "1px solid #e0e0e0", borderRadius: 14, padding: "14px 16px" }}>
              <div style={{ fontFamily: monoFont, fontSize: 15, color: "#59595e" }}>DOSIS FIJA (IRA)</div>
              <div style={{ fontFamily: monoFont, fontSize: 24, fontWeight: 800, color: "#c00000", marginTop: 4 }}>Toxicidad</div>
            </div>
            <div style={{ backgroundColor: "#ffffff", border: "1px solid #e0e0e0", borderRadius: 14, padding: "14px 16px" }}>
              <div style={{ fontFamily: monoFont, fontSize: 15, color: "#59595e" }}>DOSIS FIJA (ARC)</div>
              <div style={{ fontFamily: monoFont, fontSize: 24, fontWeight: 800, color: "#9a4d00", marginTop: 4 }}>Subexposición</div>
            </div>
            <div style={{ backgroundColor: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 14, padding: "14px 16px" }}>
              <div style={{ fontFamily: monoFont, fontSize: 15, color: "#0066cc", fontWeight: 700 }}>PK-BAYES MAP</div>
              <div style={{ fontFamily: monoFont, fontSize: 24, fontWeight: 800, color: "#047857", marginTop: 4 }}>En Diana</div>
            </div>
          </div>
        </Interactive.Div>
      </div>

      {/* Subtle Bottom Progress Strip */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12 }}>
        <span style={{ fontFamily: monoFont, fontSize: 16, color: "#59595e" }}>
          APOYO A LA DECISIÓN CLÍNICA · VALIDACIÓN PROFESIONAL OBLIGATORIA
        </span>
        <span style={{ fontFamily: monoFont, fontSize: 16, color: "#0066cc", fontWeight: 700 }}>
          pk-bayes.com
        </span>
      </div>
    </AbsoluteFill>
  );
};
