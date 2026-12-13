import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ClinicalWindowHeader,
  CoolSlideCanvas,
  CraftCard,
  EMIL_EASE_IN_OUT,
  EyebrowPill,
  PK_COLORS,
  useEmilEnter,
} from "../components/CoolLightPrimitives";
import { bodyFont, displayFont, monoFont } from "../fonts";

/**
 * Slide 2 — Narrative-Synced Vancomycin Module:
 * Narration: "Alcanza la ventana terapéutica desde el primer día. En vancomicina,
 * cinco modelos bicompartimentales exigen dato renal real, integrando creatinina dinámica,
 * hemodiálisis y terapia de reemplazo renal continua con precisión clínica."
 *
 * Visual: Real PK-Bayes Vancomycin Telemetry Panel showing:
 * - 5 PopPK 2-compartment model tabs (Goti, Thomson, Buelga, Colin, Okada)
 * - Live AUC24/MIC 400-600 target curve
 * - Dynamic Stepwise Creatinine chart synchronized below (0.9 -> 1.9 AKI -> 1.2 mg/dL)
 * - Active Renal Mode Pills highlighting sequentially: Creatinina dinámica -> Hemodiálisis -> TRRC!
 */
export const Scene02Vancomycin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hAnim = useEmilEnter(0.18, 0.45, 18);
  const subAnim = useEmilEnter(0.5, 0.42, 12);
  const c1Anim = useEmilEnter(2.0, 0.42, 14);
  const c2Anim = useEmilEnter(5.8, 0.42, 14);
  const c3Anim = useEmilEnter(8.6, 0.42, 14);

  // Plot left-to-right clip-path reveals synced to speech
  const curveReveal = interpolate(frame, [0.9 * fps, 3.8 * fps], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_IN_OUT,
  });

  const creatReveal = interpolate(frame, [6.0 * fps, 8.2 * fps], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_IN_OUT,
  });

  // Determine which renal modality pill is highlighted in sync with the narrator's exact words
  // 0..8.6s: Creatinina dinámica (index 0)
  // 8.6..10.4s: Hemodiálisis (index 1)
  // 10.4s+: TRRC continua (index 2)
  const activeMode = frame < 8.6 * fps ? 0 : frame < 10.4 * fps ? 1 : 2;

  const models = ["Goti", "Thomson", "Buelga", "Colin", "Okada"];
  const renalModes = [
    { label: "Creatinina dinámica", sub: "Tramos temporales" },
    { label: "Hemodiálisis (HD)", sub: "Aclaramiento intermitente" },
    { label: "TRRC continua", sub: "Efluente UCI 24h" },
  ];

  const aucValue = Math.round(
    interpolate(frame, [1.2 * fps, 3.4 * fps], [320, 492], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EMIL_EASE_IN_OUT,
    })
  );

  return (
    <CoolSlideCanvas
      slideNumber={2}
      audioSrc="audio/scene02.mp3"
      accentColor={PK_COLORS.emerald}
      accentGradient="linear-gradient(90deg, #047857 0%, #10B981 55%, #0066CC 100%)"
      bottomTag="VANCOMICINA · 5 MODELOS BICOMPARTIMENTALES · AUC₂₄/MIC 400–600"
      ambientGlowPosition="70% 45%"
      ambientGlowColor="rgba(16, 185, 129, 0.085)"
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "0.88fr 1.12fr",
          gap: 40,
          height: "100%",
          alignItems: "center",
        }}
      >
        {/* LEFT COLUMN: Narrative Copy + 3 Crisp Feature Rows */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <EyebrowPill
            label="Vancomicina · Control Renal Real"
            color={PK_COLORS.emerald}
            bg={PK_COLORS.emeraldSoft}
          />

          <div
            style={{
              ...hAnim,
              fontFamily: displayFont,
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.036em",
              color: PK_COLORS.ink,
              marginTop: 20,
            }}
          >
            <div>Ventana terapéutica</div>
            <div style={{ color: PK_COLORS.emerald }}>desde el primer día.</div>
          </div>

          <div
            style={{
              ...subAnim,
              fontFamily: bodyFont,
              fontSize: 23,
              lineHeight: 1.45,
              color: PK_COLORS.inkSecondary,
              marginTop: 16,
              marginBottom: 26,
            }}
          >
            Exige dato renal real desde el paso inicial: nunca dosifica a ciegas
            sobre valores ficticios.
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
            {[
              {
                anim: c1Anim,
                num: "01",
                title: "5 modelos bicompartimentales",
                detail:
                  "Goti, Thomson, Buelga, Colin y Okada con estado estacionario exacto.",
                color: PK_COLORS.blue,
                bg: PK_COLORS.blueSoft,
              },
              {
                anim: c2Anim,
                num: "02",
                title: "Creatinina dinámica por tramos",
                detail:
                  "Adapta el aclaramiento hora a hora ante lesión renal aguda (AKI).",
                color: PK_COLORS.emerald,
                bg: PK_COLORS.emeraldSoft,
              },
              {
                anim: c3Anim,
                num: "03",
                title: "Hemodiálisis y TRRC continua",
                detail:
                  "Modelado dedicado para soporte renal intermitente y continuo en UCI.",
                color: PK_COLORS.blue,
                bg: PK_COLORS.blueSoft,
              },
            ].map((item) => (
              <div key={item.num} style={item.anim}>
                <CraftCard
                  radius={18}
                  style={{
                    padding: "18px 22px",
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      backgroundColor: item.bg,
                      color: item.color,
                      fontFamily: monoFont,
                      fontSize: 16,
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {item.num}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: displayFont,
                        fontSize: 21,
                        fontWeight: 700,
                        color: PK_COLORS.ink,
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontSize: 16,
                        color: PK_COLORS.inkMuted,
                        marginTop: 4,
                        lineHeight: 1.38,
                      }}
                    >
                      {item.detail}
                    </div>
                  </div>
                </CraftCard>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Live PK-Bayes Vancomycin Dual-Chart Telemetry Panel */}
        <CraftCard bezel radius={24} style={{ height: 742 }}>
          <ClinicalWindowHeader
            title="VANCOMICINA · MONITOR BICOMPARTIMENTAL + FUNCIÓN RENAL"
            badge={`AUC₂₄/MIC ${aucValue} · META 400–600`}
            badgeColor={PK_COLORS.emerald}
            badgeBg={PK_COLORS.emeraldSoft}
          />

          <div
            style={{
              flex: 1,
              padding: "20px 26px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            {/* 5 PopPK Models Strip */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
              }}
            >
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: 12,
                  fontWeight: 700,
                  color: PK_COLORS.inkMuted,
                  letterSpacing: "0.08em",
                }}
              >
                5 MODELOS POPPK:
              </span>
              <div style={{ display: "flex", gap: 8 }}>
                {models.map((m, idx) => (
                  <span
                    key={m}
                    style={{
                      fontFamily: monoFont,
                      fontSize: 13,
                      fontWeight: 700,
                      padding: "6px 14px",
                      borderRadius: 999,
                      backgroundColor:
                        idx === 0 ? PK_COLORS.blue : PK_COLORS.surfaceSubtle,
                      color: idx === 0 ? "#FFFFFF" : PK_COLORS.inkSecondary,
                      boxShadow:
                        idx === 0
                          ? "0 4px 12px rgba(0, 102, 204, 0.25)"
                          : "inset 0 0 0 1px rgba(15, 23, 42, 0.08)",
                    }}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Chart 1: 2-Compartment Plasma Curve */}
            <div
              style={{
                backgroundColor: "#FAFCFF",
                borderRadius: 16,
                padding: "14px 18px 10px",
                boxShadow: "inset 0 0 0 1px rgba(15, 23, 42, 0.06)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontFamily: monoFont,
                    fontSize: 12,
                    fontWeight: 700,
                    color: PK_COLORS.blue,
                  }}
                >
                  CONCENTRACIÓN PLASMÁTICA (mg/L) · 2 COMPARTIMENTOS
                </span>
                <span
                  style={{
                    fontFamily: monoFont,
                    fontSize: 12,
                    fontWeight: 700,
                    color: PK_COLORS.emerald,
                  }}
                >
                  VALLE META 12–16 mg/L ✓
                </span>
              </div>

              <svg viewBox="0 0 800 220" style={{ width: "100%", height: 225 }}>
                <defs>
                  <linearGradient id="vancoFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#0066CC" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                {/* Therapeutic Corridor */}
                <rect
                  x="48"
                  y="78"
                  width="736"
                  height="74"
                  rx="6"
                  fill="#ECFDF5"
                  stroke="#10B981"
                  strokeOpacity="0.3"
                />
                <line x1="48" y1="78" x2="784" y2="78" stroke="#10B981" strokeDasharray="4 4" strokeOpacity="0.5" />
                <line x1="48" y1="152" x2="784" y2="152" stroke="#10B981" strokeDasharray="4 4" strokeOpacity="0.5" />

                <text x="40" y="34" textAnchor="end" fill="#64748B" fontFamily={monoFont} fontSize="12">40</text>
                <text x="40" y="83" textAnchor="end" fill="#047857" fontFamily={monoFont} fontSize="12" fontWeight="700">20</text>
                <text x="40" y="156" textAnchor="end" fill="#047857" fontFamily={monoFont} fontSize="12" fontWeight="700">10</text>
                <text x="40" y="206" textAnchor="end" fill="#64748B" fontFamily={monoFont} fontSize="12">0</text>

                {/* Two-compartment biphasic curve (distribution alpha + elimination beta) */}
                <g style={{ clipPath: `inset(0 ${curveReveal}% 0 0)` }}>
                  <path
                    d="M 48 202 L 74 44 C 86 96 122 122 224 146 L 250 56 C 264 102 318 124 410 132 L 434 72 C 452 108 504 128 598 144 L 622 62 C 638 104 696 128 784 146 L 784 202 Z"
                    fill="url(#vancoFill)"
                  />
                  <path
                    d="M 48 202 L 74 44 C 86 96 122 122 224 146 L 250 56 C 264 102 318 124 410 132 L 434 72 C 452 108 504 128 598 144 L 622 62 C 638 104 696 128 784 146"
                    fill="none"
                    stroke={PK_COLORS.blue}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="408" cy="132" r="6" fill="#FFFFFF" stroke={PK_COLORS.emerald} strokeWidth="3.5" />
                  <circle cx="596" cy="144" r="6" fill="#FFFFFF" stroke={PK_COLORS.blue} strokeWidth="3.5" />
                </g>
              </svg>
            </div>

            {/* Chart 2: Synchronized Dynamic Stepwise Creatinine */}
            <div
              style={{
                backgroundColor: "#FAFCFF",
                borderRadius: 16,
                padding: "14px 18px 10px",
                boxShadow: "inset 0 0 0 1px rgba(15, 23, 42, 0.06)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 4,
                }}
              >
                <span
                  style={{
                    fontFamily: monoFont,
                    fontSize: 12,
                    fontWeight: 700,
                    color: PK_COLORS.emerald,
                  }}
                >
                  CREATININA DINÁMICA POR TRAMOS (mg/dL) · DATO RENAL REAL
                </span>
                <span
                  style={{
                    fontFamily: monoFont,
                    fontSize: 12,
                    fontWeight: 700,
                    color: PK_COLORS.amber,
                  }}
                >
                  TRAMO 2: AKI DETECTADA → AJUSTE AUTOMÁTICO
                </span>
              </div>

              <svg viewBox="0 0 800 136" style={{ width: "100%", height: 138 }}>
                <line x1="48" y1="34" x2="784" y2="34" stroke="#E2E8F0" strokeDasharray="4 4" />
                <line x1="48" y1="78" x2="784" y2="78" stroke="#E2E8F0" strokeDasharray="4 4" />
                <line x1="48" y1="112" x2="784" y2="112" stroke="#CBD5E1" />

                <text x="40" y="38" textAnchor="end" fill="#9A4D00" fontFamily={monoFont} fontSize="12" fontWeight="700">2,0</text>
                <text x="40" y="82" textAnchor="end" fill="#64748B" fontFamily={monoFont} fontSize="12">1,0</text>

                {/* Stepwise Creatinine Path */}
                <g style={{ clipPath: `inset(0 ${creatReveal}% 0 0)` }}>
                  {/* Shaded AKI interval */}
                  <rect x="280" y="18" width="250" height="94" rx="6" fill="#FFFBEB" />
                  <path
                    d="M 48 84 L 280 84 L 280 38 L 530 38 L 530 68 L 784 68"
                    fill="none"
                    stroke={PK_COLORS.amberBright}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Step Value Pills */}
                  <text x="164" y="72" textAnchor="middle" fill="#047857" fontFamily={monoFont} fontSize="13" fontWeight="700">0–24h: 0,9 mg/dL</text>
                  <text x="405" y="30" textAnchor="middle" fill="#9A4D00" fontFamily={monoFont} fontSize="13" fontWeight="800">24–48h: 1,9 mg/dL (AKI)</text>
                  <text x="656" y="58" textAnchor="middle" fill="#0066CC" fontFamily={monoFont} fontSize="13" fontWeight="700">48–72h: 1,2 mg/dL</text>
                </g>

                <text x="48" y="130" fill="#64748B" fontFamily={monoFont} fontSize="12">0h</text>
                <text x="280" y="130" textAnchor="middle" fill="#64748B" fontFamily={monoFont} fontSize="12">24h</text>
                <text x="530" y="130" textAnchor="middle" fill="#64748B" fontFamily={monoFont} fontSize="12">48h</text>
                <text x="784" y="130" textAnchor="end" fill="#64748B" fontFamily={monoFont} fontSize="12">72h</text>
              </svg>
            </div>

            {/* Interactive Segmented Renal Support Bar (highlights in sync with audio!) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 12,
                backgroundColor: "#EEF3F9",
                padding: 6,
                borderRadius: 16,
              }}
            >
              {renalModes.map((mode, idx) => {
                const isActive = idx === activeMode;
                return (
                  <div
                    key={mode.label}
                    style={{
                      backgroundColor: isActive ? "#FFFFFF" : "transparent",
                      boxShadow: isActive
                        ? "0 0 0 1px rgba(4, 120, 87, 0.22), 0 6px 18px rgba(15, 23, 42, 0.08)"
                        : "none",
                      borderRadius: 12,
                      padding: "12px 16px",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: displayFont,
                        fontSize: 17,
                        fontWeight: 800,
                        color: isActive ? PK_COLORS.emerald : PK_COLORS.inkMuted,
                      }}
                    >
                      {isActive ? "● " : ""}
                      {mode.label}
                    </div>
                    <div
                      style={{
                        fontFamily: monoFont,
                        fontSize: 12,
                        fontWeight: 600,
                        color: isActive ? PK_COLORS.inkSecondary : PK_COLORS.inkSubtle,
                        marginTop: 3,
                      }}
                    >
                      {mode.sub}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CraftCard>
      </div>
    </CoolSlideCanvas>
  );
};
