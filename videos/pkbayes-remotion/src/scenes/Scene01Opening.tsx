import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ClinicalWindowHeader,
  CoolSlideCanvas,
  CraftCard,
  EMIL_EASE_IN_OUT,
  EMIL_EASE_OUT,
  EyebrowPill,
  PK_COLORS,
  useEmilEnter,
} from "../components/CoolLightPrimitives";
import { bodyFont, displayFont, monoFont } from "../fonts";

/**
 * Slide 1 — Narrative-Synced Hook:
 * Narration: "Dosificar con fórmulas promedio pone en riesgo a tus pacientes más complejos.
 * En cuidados intensivos y neurología, cada hora cuenta. Conoce PK-Bayes:
 * farmacocinética bayesiana de precisión diseñada para decidir con certeza."
 *
 * Visual: Real animated PK Plasma Concentration vs. Time Curve showing
 * (1) Dashed Red "Dosis promedio" failing (toxic peak + subtherapeutic trough),
 * (2) Transforming smoothly into Individualized Bayesian MAP Curve locked in green Target Window!
 * Plus: 3 REAL clinical drugs (Vancomicina · Fenitoína · Ácido Valproico).
 */
export const Scene01Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hAnim = useEmilEnter(0.18, 0.48, 18);
  const subAnim = useEmilEnter(0.55, 0.45, 14);
  const drugsAnim = useEmilEnter(1.1, 0.45, 12);
  const beforeAnim = useEmilEnter(1.6, 0.45, 14);
  const afterAnim = useEmilEnter(6.6, 0.48, 14);

  // Synced curve animation (clip-path hardware-accelerated left-to-right reveal per emil-design-eng!)
  // 0.8s -> 3.6s: Average-formula erratic red curve draws across chart
  const redReveal = interpolate(frame, [0.8 * fps, 3.6 * fps], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_IN_OUT,
  });

  // 6.2s -> 7.2s: Red curve gracefully recedes when PK-Bayes Bayesian solution enters (blur + dim)
  const redOpacity = interpolate(frame, [6.2 * fps, 7.2 * fps], [1, 0.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_OUT,
  });

  // 6.4s -> 7.1s: Measured patient plasma samples appear (scale 0.9 -> 1, never 0!)
  const sampleOpacity = interpolate(frame, [6.2 * fps, 6.8 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_OUT,
  });

  // 6.8s -> 9.6s: Individualized PK-Bayes MAP Blue Curve draws cleanly into therapeutic window
  const bayesReveal = interpolate(frame, [6.8 * fps, 9.6 * fps], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_IN_OUT,
  });

  // 9.8s -> 10.4s: Sonner-style clinical certainty recommendation toast slides in
  const toastAnim = useEmilEnter(9.8, 0.45, 16);

  // Risk alert tag appears as red curve hits toxic peak (~2.0s) and fades cleanly to 0 when Bayesian curve takes over
  const riskTagOpacity =
    interpolate(frame, [2.0 * fps, 2.4 * fps], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [6.2 * fps, 6.8 * fps], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const drugs = [
    { name: "Vancomicina", dot: PK_COLORS.emeraldBright },
    { name: "Fenitoína", dot: PK_COLORS.violet },
    { name: "Ácido Valproico", dot: PK_COLORS.amberBright },
  ];

  return (
    <CoolSlideCanvas
      slideNumber={1}
      audioSrc="audio/scene01.mp3"
      accentColor={PK_COLORS.blue}
      accentGradient="linear-gradient(90deg, #0066CC 0%, #0EA5E9 60%, #10B981 100%)"
      bottomTag="FARMACOCINÉTICA BAYESIANA DE PRECISIÓN · 3 FÁRMACOS CRÍTICOS"
      ambientGlowPosition="74% 38%"
      ambientGlowColor="rgba(0, 102, 204, 0.085)"
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "0.94fr 1.06fr",
          gap: 44,
          height: "100%",
          alignItems: "center",
        }}
      >
        {/* LEFT COLUMN: Clear Clinical Value Proposition */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <EyebrowPill
            label="UCI · Neurología · Farmacia Clínica"
            color={PK_COLORS.blue}
            bg={PK_COLORS.blueSoft}
          />

          <div
            style={{
              ...hAnim,
              fontFamily: displayFont,
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.036em",
              color: PK_COLORS.ink,
              marginTop: 22,
            }}
          >
            <div>Las dosis promedio</div>
            <div style={{ color: PK_COLORS.blue }}>fallan en críticos.</div>
          </div>

          <div
            style={{
              ...subAnim,
              fontFamily: bodyFont,
              fontSize: 24,
              lineHeight: 1.46,
              color: PK_COLORS.inkSecondary,
              marginTop: 20,
            }}
          >
            En cuidados intensivos y neurología, cada hora cuenta. PK-Bayes
            ajusta cada esquema al paciente real con inferencia bayesiana MAP.
          </div>

          {/* 3 Real Clinical Modules */}
          <div
            style={{
              ...drugsAnim,
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginTop: 26,
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 13,
                fontWeight: 700,
                color: PK_COLORS.inkMuted,
                letterSpacing: "0.08em",
                marginRight: 4,
              }}
            >
              3 FÁRMACOS:
            </span>
            {drugs.map((d) => (
              <div
                key={d.name}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  backgroundColor: "#FFFFFF",
                  boxShadow:
                    "0 0 0 1px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.04)",
                  borderRadius: 999,
                  padding: "7px 15px",
                  fontFamily: displayFont,
                  fontSize: 16,
                  fontWeight: 700,
                  color: PK_COLORS.ink,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 999,
                    backgroundColor: d.dot,
                  }}
                />
                {d.name}
              </div>
            ))}
          </div>

          {/* Matched-Height Before/After Contrast Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              alignItems: "stretch",
              gap: 16,
              marginTop: 28,
            }}
          >
            <div style={{ ...beforeAnim, display: "flex" }}>
              <CraftCard
                style={{
                  width: "100%",
                  padding: "20px 22px",
                  backgroundColor: "#FFFDFD",
                  boxShadow:
                    "0 0 0 1px rgba(220, 38, 38, 0.16), 0 8px 24px rgba(220, 38, 38, 0.05)",
                }}
                radius={18}
              >
                <div
                  style={{
                    fontFamily: monoFont,
                    fontSize: 12,
                    fontWeight: 700,
                    color: PK_COLORS.red,
                    letterSpacing: "0.08em",
                  }}
                >
                  FÓRMULA PROMEDIO
                </div>
                <div
                  style={{
                    fontFamily: displayFont,
                    fontSize: 20,
                    fontWeight: 700,
                    color: PK_COLORS.ink,
                    marginTop: 8,
                    lineHeight: 1.25,
                  }}
                >
                  Picos tóxicos o falla terapéutica
                </div>
                <div
                  style={{
                    fontSize: 15,
                    color: PK_COLORS.inkMuted,
                    marginTop: 6,
                    lineHeight: 1.4,
                  }}
                >
                  Asume un paciente estándar que no existe en UCI.
                </div>
              </CraftCard>
            </div>

            <div style={{ ...afterAnim, display: "flex" }}>
              <CraftCard
                style={{
                  width: "100%",
                  padding: "20px 22px",
                  backgroundColor: "#FAFCFF",
                  boxShadow:
                    "0 0 0 1px rgba(0, 102, 204, 0.22), 0 8px 24px rgba(0, 102, 204, 0.06)",
                }}
                radius={18}
              >
                <div
                  style={{
                    fontFamily: monoFont,
                    fontSize: 12,
                    fontWeight: 700,
                    color: PK_COLORS.blue,
                    letterSpacing: "0.08em",
                  }}
                >
                  INFERENCIA PK-BAYES
                </div>
                <div
                  style={{
                    fontFamily: displayFont,
                    fontSize: 20,
                    fontWeight: 700,
                    color: PK_COLORS.ink,
                    marginTop: 8,
                    lineHeight: 1.25,
                  }}
                >
                  Curva individualizada al paciente
                </div>
                <div
                  style={{
                    fontSize: 15,
                    color: PK_COLORS.inkMuted,
                    marginTop: 6,
                    lineHeight: 1.4,
                  }}
                >
                  Combina modelo poblacional + niveles reales en segundos.
                </div>
              </CraftCard>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Real Animated Clinical Concentration-Time Chart */}
        <CraftCard bezel radius={24} style={{ height: 730 }}>
          <ClinicalWindowHeader
            title="SIMULACIÓN CLÍNICA · CONCENTRACIÓN VS. TIEMPO"
            badge={frame >= 6.8 * fps ? "MAP BAYESIANO ACTIVO" : "DOSIS ESTÁNDAR"}
            badgeColor={frame >= 6.8 * fps ? PK_COLORS.emerald : PK_COLORS.red}
            badgeBg={frame >= 6.8 * fps ? PK_COLORS.emeraldSoft : PK_COLORS.redSoft}
          />

          <div
            style={{
              flex: 1,
              padding: "24px 28px 26px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              position: "relative",
            }}
          >
            {/* Legend Row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      width: 24,
                      height: 3,
                      borderTop: `3px dashed ${PK_COLORS.redBright}`,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: PK_COLORS.inkMuted,
                    }}
                  >
                    Dosis estándar promedio
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      width: 24,
                      height: 4,
                      borderRadius: 99,
                      backgroundColor: PK_COLORS.blue,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: PK_COLORS.ink,
                    }}
                  >
                    Curva PK-Bayes (MAP)
                  </span>
                </div>
              </div>
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: 13,
                  fontWeight: 600,
                  color: PK_COLORS.inkSubtle,
                }}
              >
                0 – 48 HORAS
              </span>
            </div>

            {/* Razor-Sharp 4K SVG Pharmacokinetic Plot */}
            <div style={{ position: "relative", width: "100%", height: 430 }}>
              <svg
                viewBox="0 0 820 420"
                style={{ width: "100%", height: "100%", overflow: "visible" }}
              >
                <defs>
                  <linearGradient id="bayesArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0066CC" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#0066CC" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Toxic Zone Band */}
                <rect
                  x="64"
                  y="24"
                  width="732"
                  height="92"
                  rx="8"
                  fill="#FEF2F2"
                />
                <text
                  x="782"
                  y="50"
                  textAnchor="end"
                  fill="#C00000"
                  fontFamily={monoFont}
                  fontSize="13"
                  fontWeight="700"
                >
                  ZONA TÓXICA (NEFRO / NEUROTOXICIDAD)
                </text>

                {/* Green Therapeutic Window Corridor */}
                <rect
                  x="64"
                  y="142"
                  width="732"
                  height="118"
                  rx="8"
                  fill="#ECFDF5"
                  stroke="#10B981"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />
                <rect x="526" y="148" width="260" height="24" rx="6" fill="#FFFFFF" fillOpacity="0.88" />
                <text
                  x="778"
                  y="165"
                  textAnchor="end"
                  fill="#047857"
                  fontFamily={monoFont}
                  fontSize="12"
                  fontWeight="700"
                >
                  VENTANA TERAPÉUTICA OBJETIVO
                </text>

                {/* Subtherapeutic Band */}
                <rect
                  x="64"
                  y="286"
                  width="732"
                  height="86"
                  rx="8"
                  fill="#F8FAFC"
                />
                <text
                  x="782"
                  y="354"
                  textAnchor="end"
                  fill="#64748B"
                  fontFamily={monoFont}
                  fontSize="13"
                  fontWeight="700"
                >
                  ZONA SUBTERAPÉUTICA (FALLA CLÍNICA)
                </text>

                {/* Crisp Gridlines & Axes */}
                {[24, 142, 260, 372].map((yPos, i) => (
                  <line
                    key={i}
                    x1="64"
                    y1={yPos}
                    x2="796"
                    y2={yPos}
                    stroke="#CBD5E1"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                ))}

                {/* Y Axis Labels */}
                <text x="52" y="34" textAnchor="end" fill="#64748B" fontFamily={monoFont} fontSize="13">40</text>
                <text x="52" y="148" textAnchor="end" fill="#047857" fontFamily={monoFont} fontSize="13" fontWeight="700">20</text>
                <text x="52" y="264" textAnchor="end" fill="#047857" fontFamily={monoFont} fontSize="13" fontWeight="700">10</text>
                <text x="52" y="376" textAnchor="end" fill="#64748B" fontFamily={monoFont} fontSize="13">0</text>

                {/* X Axis Labels */}
                {[
                  { x: 64, lbl: "0h" },
                  { x: 247, lbl: "12h" },
                  { x: 430, lbl: "24h" },
                  { x: 613, lbl: "36h" },
                  { x: 796, lbl: "48h" },
                ].map((t) => (
                  <text
                    key={t.lbl}
                    x={t.x}
                    y="404"
                    textAnchor="middle"
                    fill="#64748B"
                    fontFamily={monoFont}
                    fontSize="14"
                    fontWeight="600"
                  >
                    {t.lbl}
                  </text>
                ))}

                {/* 1. Average Standard Formula Erratic Red Curve (clipped left-to-right!) */}
                <g
                  style={{
                    opacity: redOpacity,
                    clipPath: `inset(0 ${redReveal}% 0 0)`,
                  }}
                >
                  <path
                    d="M 64 365 L 110 56 C 145 120 190 295 247 338 L 292 48 C 330 115 380 302 430 342 L 476 42 C 520 118 570 308 613 345 L 658 40 C 700 118 748 288 796 326"
                    fill="none"
                    stroke={PK_COLORS.redBright}
                    strokeWidth="4"
                    strokeDasharray="10 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Toxic spike dot */}
                  <circle cx="292" cy="48" r="8" fill={PK_COLORS.redBright} />
                  <circle cx="292" cy="48" r="15" fill={PK_COLORS.redBright} opacity="0.2" />
                </g>

                {/* 2. PK-Bayes Individualized Smooth Curve (clipped left-to-right!) */}
                <g style={{ clipPath: `inset(0 ${bayesReveal}% 0 0)` }}>
                  <path
                    d="M 64 365 L 106 172 C 148 194 196 228 247 244 L 288 168 C 336 190 382 224 430 240 L 472 168 C 518 190 566 224 613 238 L 654 176 C 702 196 750 226 796 240 L 796 372 L 64 372 Z"
                    fill="url(#bayesArea)"
                  />
                  <path
                    d="M 64 365 L 106 172 C 148 194 196 228 247 244 L 288 168 C 336 190 382 224 430 240 L 472 168 C 518 190 566 224 613 238 L 654 176 C 702 196 750 226 796 240"
                    fill="none"
                    stroke={PK_COLORS.blue}
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Measured Clinical Blood Samples */}
                <g style={{ opacity: sampleOpacity }}>
                  <circle cx="236" cy="240" r="12" fill="#0066CC" opacity="0.18" />
                  <circle cx="236" cy="240" r="6.5" fill="#FFFFFF" stroke="#0066CC" strokeWidth="3.5" />
                  <rect x="164" y="256" width="144" height="28" rx="8" fill="#1D1D1F" />
                  <text
                    x="236"
                    y="275"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily={monoFont}
                    fontSize="12"
                    fontWeight="700"
                  >
                    Nivel medido #1
                  </text>

                  <circle cx="422" cy="236" r="12" fill="#047857" opacity="0.18" />
                  <circle cx="422" cy="236" r="6.5" fill="#FFFFFF" stroke="#047857" strokeWidth="3.5" />
                  <rect x="352" y="254" width="140" height="28" rx="8" fill="#047857" />
                  <text
                    x="422"
                    y="273"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily={monoFont}
                    fontSize="12"
                    fontWeight="700"
                  >
                    Ajuste MAP ✓
                  </text>
                </g>
              </svg>

              {/* Floating Red Risk Callout */}
              <div
                style={{
                  position: "absolute",
                  top: 34,
                  left: 256,
                  opacity: riskTagOpacity,
                  backgroundColor: "#FFFFFF",
                  boxShadow:
                    "0 0 0 1px rgba(220, 38, 38, 0.28), 0 8px 20px rgba(220, 38, 38, 0.12)",
                  borderRadius: 12,
                  padding: "8px 14px",
                  fontFamily: monoFont,
                  fontSize: 13,
                  fontWeight: 700,
                  color: PK_COLORS.red,
                }}
              >
                ⚠ Sobredosis pico: 38,4 mg/L
              </div>
            </div>

            {/* Bottom Sonner-Style Clinical Decision Card */}
            <div
              style={{
                ...toastAnim,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "18px 22px",
                borderRadius: 16,
                backgroundColor: "#F8FBFF",
                boxShadow:
                  "0 0 0 1px rgba(0, 102, 204, 0.18), 0 10px 26px rgba(0, 102, 204, 0.08)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: PK_COLORS.emeraldSoft,
                    color: PK_COLORS.emerald,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    fontWeight: 800,
                  }}
                >
                  ✓
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: monoFont,
                      fontSize: 12,
                      fontWeight: 700,
                      color: PK_COLORS.blue,
                      letterSpacing: "0.08em",
                    }}
                  >
                    ESQUEMA INDIVIDUALIZADO · DECISIÓN CON CERTEZA
                  </div>
                  <div
                    style={{
                      fontFamily: displayFont,
                      fontSize: 20,
                      fontWeight: 800,
                      color: PK_COLORS.ink,
                      marginTop: 2,
                    }}
                  >
                    1.250 mg c/12h IV · Exposición en meta desde la primera dosis
                  </div>
                </div>
              </div>
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: 18,
                  fontWeight: 800,
                  color: PK_COLORS.emerald,
                  backgroundColor: PK_COLORS.emeraldSoft,
                  padding: "8px 16px",
                  borderRadius: 12,
                  whiteSpace: "nowrap",
                }}
              >
                AUC 485
              </div>
            </div>
          </div>
        </CraftCard>
      </div>
    </CoolSlideCanvas>
  );
};
