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
 * Slide 3 — Pattern Break (1/3 mark): Clinical Visual LEFT + 18x Hero Copy RIGHT
 * Narration: "Domina la farmacocinética no lineal sin fricción. Para fenitoína,
 * un motor dieciocho veces más rápido combina farmacogenética C-Y-P-2-C-9,
 * albúmina obligatoria y corrección urémica Winter-Tozer,
 * avisando al instante cuando el nivel total pierde fiabilidad."
 *
 * Visual: Real Michaelis-Menten Saturation Curve (CYP2C9 *1/*1 vs *1/*3)
 * + Live Winter-Tozer Uremic (k = 0.1) Correction Card
 * + Sonner-style "Nivel total pierde fiabilidad" Warning Banner!
 */
export const Scene03Phenytoin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const speedVal = Math.round(
    interpolate(frame, [2.2 * fps, 4.4 * fps], [1, 18], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EMIL_EASE_OUT,
    })
  );

  const heroAnim = useEmilEnter(0.2, 0.48, 16);
  const r1Anim = useEmilEnter(5.8, 0.45, 14);
  const r2Anim = useEmilEnter(9.2, 0.45, 14);
  const r3Anim = useEmilEnter(13.2, 0.45, 14);

  // Synced curve animations
  const normalCurveReveal = interpolate(frame, [0.9 * fps, 3.6 * fps], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_IN_OUT,
  });

  const cypCurveReveal = interpolate(frame, [5.8 * fps, 8.4 * fps], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_IN_OUT,
  });

  const wtCardAnim = useEmilEnter(9.4, 0.48, 14);
  const alertAnim = useEmilEnter(13.2, 0.45, 12);

  return (
    <CoolSlideCanvas
      slideNumber={3}
      audioSrc="audio/scene03.mp3"
      accentColor={PK_COLORS.violet}
      accentGradient="linear-gradient(90deg, #6D28D9 0%, #0066CC 65%, #D97706 100%)"
      bottomTag="FENITOÍNA · MICHAELIS-MENTEN 18× · CYP2C9 · WINTER-TOZER (k = 0,1)"
      ambientGlowPosition="26% 45%"
      ambientGlowColor="rgba(109, 40, 217, 0.085)"
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.12fr 0.88fr",
          gap: 40,
          height: "100%",
          alignItems: "center",
        }}
      >
        {/* LEFT COLUMN: Real Michaelis-Menten Non-Linear Plot + Winter-Tozer Calculator */}
        <CraftCard
          bezel
          bezelBg="rgba(237, 233, 254, 0.62)"
          radius={24}
          style={{ height: 742 }}
        >
          <ClinicalWindowHeader
            title="FENITOÍNA · CURVA DE SATURACIÓN MICHAELIS-MENTEN"
            badge="MOTOR 18× MÁS RÁPIDO"
            badgeColor={PK_COLORS.violet}
            badgeBg={PK_COLORS.violetSoft}
          />

          <div
            style={{
              flex: 1,
              padding: "18px 24px 22px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            {/* Legend */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 20, height: 4, borderRadius: 99, backgroundColor: PK_COLORS.blue }} />
                  <span style={{ fontSize: 14, fontWeight: 700, color: PK_COLORS.ink }}>
                    CYP2C9 *1/*1 (Normal)
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 20, height: 4, borderRadius: 99, backgroundColor: PK_COLORS.violet }} />
                  <span style={{ fontSize: 14, fontWeight: 700, color: PK_COLORS.violet }}>
                    CYP2C9 *1/*3 (Vmax ↓)
                  </span>
                </div>
              </div>
              <span style={{ fontFamily: monoFont, fontSize: 12, fontWeight: 700, color: PK_COLORS.inkMuted }}>
                MISMA DOSIS → RESPUESTA NO LINEAL
              </span>
            </div>

            {/* Michaelis-Menten Hockey-Stick Curve SVG */}
            <div
              style={{
                backgroundColor: "#FAFBFD",
                borderRadius: 16,
                padding: "10px 14px",
                boxShadow: "inset 0 0 0 1px rgba(15, 23, 42, 0.06)",
              }}
            >
              <svg viewBox="0 0 800 315" style={{ width: "100%", height: 308 }}>
                {/* Toxic Zone > 20 mg/L */}
                <rect x="64" y="16" width="716" height="96" rx="6" fill="#FEF2F2" />
                <rect x="576" y="74" width="196" height="24" rx="6" fill="#FFFFFF" fillOpacity="0.9" />
                <text x="764" y="90" textAnchor="end" fill="#C00000" fontFamily={monoFont} fontSize="12" fontWeight="700">
                  ZONA TÓXICA (&gt; 20 mg/L)
                </text>

                {/* Therapeutic Band 10-20 mg/L */}
                <rect x="64" y="112" width="716" height="86" rx="6" fill="#ECFDF5" stroke="#10B981" strokeOpacity="0.3" />
                <text x="768" y="135" textAnchor="end" fill="#047857" fontFamily={monoFont} fontSize="12" fontWeight="700">
                  RANGO TERAPÉUTICO (10 – 20 mg/L)
                </text>

                {/* Axes */}
                <line x1="64" y1="278" x2="780" y2="278" stroke="#CBD5E1" strokeWidth="1.5" />
                <line x1="64" y1="16" x2="64" y2="278" stroke="#CBD5E1" strokeWidth="1.5" />

                {/* Vertical reference line at 300 mg/day */}
                <line x1="452" y1="24" x2="452" y2="278" stroke="#94A3B8" strokeDasharray="5 5" strokeWidth="1.5" />

                <text x="54" y="28" textAnchor="end" fill="#C00000" fontFamily={monoFont} fontSize="12" fontWeight="700">35</text>
                <text x="54" y="116" textAnchor="end" fill="#047857" fontFamily={monoFont} fontSize="12" fontWeight="700">20</text>
                <text x="54" y="200" textAnchor="end" fill="#047857" fontFamily={monoFont} fontSize="12" fontWeight="700">10</text>
                <text x="54" y="282" textAnchor="end" fill="#64748B" fontFamily={monoFont} fontSize="12">0</text>

                {[
                  { x: 64, lbl: "0" },
                  { x: 258, lbl: "150" },
                  { x: 452, lbl: "300 mg/día" },
                  { x: 646, lbl: "450" },
                  { x: 774, lbl: "600" },
                ].map((t) => (
                  <text key={t.lbl} x={t.x} y="302" textAnchor="middle" fill="#64748B" fontFamily={monoFont} fontSize="13" fontWeight="600">
                    {t.lbl}
                  </text>
                ))}

                {/* Normal CYP2C9 *1/*1 Curve */}
                <g style={{ clipPath: `inset(0 ${normalCurveReveal}% 0 0)` }}>
                  <path
                    d="M 64 278 C 190 268 350 232 452 162 C 538 104 600 58 648 22"
                    fill="none"
                    stroke={PK_COLORS.blue}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <circle cx="452" cy="162" r="7" fill="#FFFFFF" stroke={PK_COLORS.blue} strokeWidth="3.5" />
                  <rect x="468" y="148" width="142" height="28" rx="8" fill="#0066CC" />
                  <text x="539" y="167" textAnchor="middle" fill="#FFFFFF" fontFamily={monoFont} fontSize="12" fontWeight="700">
                    *1/*1 → 14 mg/L
                  </text>
                </g>

                {/* Slow Metabolizer CYP2C9 *1/*3 Curve (Left-Shifted Steep Saturation!) */}
                <g style={{ clipPath: `inset(0 ${cypCurveReveal}% 0 0)` }}>
                  <path
                    d="M 64 278 C 168 258 286 206 376 122 C 420 82 448 48 474 20"
                    fill="none"
                    stroke={PK_COLORS.violet}
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <circle cx="452" cy="48" r="13" fill="#DC2626" opacity="0.2" />
                  <circle cx="452" cy="48" r="7" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2.5" />
                  <rect x="210" y="34" width="224" height="30" rx="8" fill="#6D28D9" />
                  <text x="322" y="54" textAnchor="middle" fill="#FFFFFF" fontFamily={monoFont} fontSize="12" fontWeight="700">
                    *1/*3 → 29 mg/L (TÓXICO)
                  </text>
                </g>
              </svg>
            </div>

            {/* Winter-Tozer Uremic (k = 0.1) Live Clinical Panel */}
            <div
              style={{
                ...wtCardAnim,
                backgroundColor: "#F8FAFF",
                borderRadius: 16,
                padding: "16px 20px",
                boxShadow: "inset 0 0 0 1px rgba(0, 102, 204, 0.14)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: monoFont, fontSize: 12, fontWeight: 800, color: PK_COLORS.blue, letterSpacing: "0.07em" }}>
                  CORRECCIÓN WINTER-TOZER URÉMICA (k = 0,1)
                </span>
                <div style={{ display: "flex", gap: 8 }}>
                  <span style={{ fontFamily: monoFont, fontSize: 12, fontWeight: 700, color: PK_COLORS.inkSecondary, backgroundColor: "#FFFFFF", padding: "4px 10px", borderRadius: 8, boxShadow: "inset 0 0 0 1px rgba(15,23,42,0.08)" }}>
                    Albúmina: 2,1 g/dL
                  </span>
                  <span style={{ fontFamily: monoFont, fontSize: 12, fontWeight: 700, color: PK_COLORS.violet, backgroundColor: PK_COLORS.violetSoft, padding: "4px 10px", borderRadius: 8 }}>
                    Uremia (CrCl &lt; 10)
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
                <div style={{ backgroundColor: "#FFFFFF", borderRadius: 12, padding: "10px 16px", flex: 1, boxShadow: "inset 0 0 0 1px rgba(15,23,42,0.07)" }}>
                  <div style={{ fontFamily: monoFont, fontSize: 11, fontWeight: 700, color: PK_COLORS.inkMuted }}>NIVEL TOTAL MEDIDO</div>
                  <div style={{ fontFamily: monoFont, fontSize: 24, fontWeight: 800, color: PK_COLORS.ink, marginTop: 2 }}>8,2 mg/L</div>
                </div>
                <div style={{ fontFamily: monoFont, fontSize: 22, fontWeight: 800, color: PK_COLORS.blue }}>→</div>
                <div style={{ backgroundColor: "#FFFDF7", borderRadius: 12, padding: "10px 16px", flex: 1.25, boxShadow: "inset 0 0 0 1px rgba(217,119,6,0.32)" }}>
                  <div style={{ fontFamily: monoFont, fontSize: 11, fontWeight: 700, color: PK_COLORS.amber }}>NIVEL CORREGIDO (k = 0,1)</div>
                  <div style={{ fontFamily: monoFont, fontSize: 24, fontWeight: 800, color: PK_COLORS.amber, marginTop: 2 }}>19,5 mg/L</div>
                </div>
              </div>

              {/* Sonner-Style Reliability Warning Toast */}
              <div
                style={{
                  ...alertAnim,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "11px 16px",
                  borderRadius: 12,
                  backgroundColor: PK_COLORS.amberSoft,
                  boxShadow: "inset 0 0 0 1px rgba(217, 119, 6, 0.34)",
                }}
              >
                <span style={{ fontFamily: displayFont, fontSize: 16, fontWeight: 700, color: PK_COLORS.amber }}>
                  ⚠ El nivel total pierde fiabilidad clínica · Evaluar fracción libre
                </span>
                <span style={{ fontFamily: monoFont, fontSize: 11, fontWeight: 800, color: "#FFFFFF", backgroundColor: PK_COLORS.amberBright, padding: "4px 10px", borderRadius: 999 }}>
                  AVISO INSTANTÁNEO
                </span>
              </div>
            </div>
          </div>
        </CraftCard>

        {/* RIGHT COLUMN: Big Number 18x Hero + 3 Precision Highlights */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <EyebrowPill
            label="Fenitoína · Neurología de Precisión"
            color={PK_COLORS.violet}
            bg={PK_COLORS.violetSoft}
          />

          <div
            style={{
              ...heroAnim,
              display: "flex",
              alignItems: "center",
              gap: 20,
              marginTop: 18,
            }}
          >
            <span
              style={{
                fontFamily: displayFont,
                fontSize: 112,
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: "-0.05em",
                background: "linear-gradient(135deg, #6D28D9 0%, #0066CC 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {speedVal}×
            </span>
            <div
              style={{
                fontFamily: displayFont,
                fontSize: 44,
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: PK_COLORS.ink,
              }}
            >
              más rápido
              <br />
              <span style={{ color: PK_COLORS.inkMuted }}>sin fricción.</span>
            </div>
          </div>

          <div
            style={{
              ...heroAnim,
              fontFamily: bodyFont,
              fontSize: 22,
              lineHeight: 1.44,
              color: PK_COLORS.inkSecondary,
              marginTop: 16,
              marginBottom: 24,
            }}
          >
            Domina la saturación enzimática combinando tres modelos poblacionales
            con seguridad bioquímica en tiempo real.
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              {
                anim: r1Anim,
                tag: "CYP2C9",
                title: "Farmacogenética integrada",
                detail: "Ajuste directo de Vmax según fenotipo metabolizador.",
                color: PK_COLORS.violet,
                bg: PK_COLORS.violetSoft,
              },
              {
                anim: r2Anim,
                tag: "k = 0,1",
                title: "Albúmina obligatoria + Winter-Tozer",
                detail: "Corrección urémica validada para enfermedad renal.",
                color: PK_COLORS.blue,
                bg: PK_COLORS.blueSoft,
              },
              {
                anim: r3Anim,
                tag: "ALERTA",
                title: "Detección de nivel total poco fiable",
                detail: "Evita decisiones engañosas en hipoalbuminemia severa.",
                color: PK_COLORS.amber,
                bg: PK_COLORS.amberSoft,
              },
            ].map((row) => (
              <div key={row.tag} style={row.anim}>
                <CraftCard
                  radius={18}
                  style={{
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <div
                    style={{
                      minWidth: 92,
                      textAlign: "center",
                      padding: "9px 12px",
                      borderRadius: 11,
                      backgroundColor: row.bg,
                      fontFamily: monoFont,
                      fontSize: 14,
                      fontWeight: 800,
                      color: row.color,
                    }}
                  >
                    {row.tag}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: displayFont,
                        fontSize: 20,
                        fontWeight: 700,
                        color: PK_COLORS.ink,
                      }}
                    >
                      {row.title}
                    </div>
                    <div
                      style={{
                        fontSize: 15,
                        color: PK_COLORS.inkMuted,
                        marginTop: 3,
                      }}
                    >
                      {row.detail}
                    </div>
                  </div>
                </CraftCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </CoolSlideCanvas>
  );
};
