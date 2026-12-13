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

export const Scene03Phenytoin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mmDraw = 900 * (1 - interpolate(frame, [1.2 * fps, 6.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  }));

  const correctedValue = interpolate(frame, [6.0 * fps, 10.2 * fps], [10.0, 28.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const barScale = interpolate(frame, [6.0 * fps, 10.2 * fps], [0.35, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#ffffff",
        fontFamily: bodyFont,
        padding: "76px 104px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Audio src={staticFile("audio/scene03.mp3")} from={8} />

      {/* Header */}
      <Interactive.Div
        name="Phenytoin Header"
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
              backgroundColor: "#9a4d00",
              borderRadius: 9999,
              padding: "8px 20px",
            }}
          >
            FÁRMACO 02 · FENITOÍNA (ORAL / IV)
          </span>
          <span style={{ fontFamily: monoFont, fontSize: 18, fontWeight: 700, color: "#9a4d00" }}>
            INTEGRADOR RK4 18X MÁS RÁPIDO · CYP2C9 · UREMIA k = 0.1
          </span>
        </div>
        <span style={{ fontFamily: monoFont, fontSize: 18, color: "#59595e" }}>03 / 06</span>
      </Interactive.Div>

      {/* Headline */}
      <Interactive.Div
        name="Phenytoin Headline"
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
          Cinética saturable <span style={{ color: "#9a4d00" }}>Michaelis-Menten</span> sobre nivel total corregido.
        </div>
      </Interactive.Div>

      {/* Two-column Mechanistic Panel */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 32,
          flex: 1,
          marginTop: 26,
        }}
      >
        {/* Left: Non-linear Michaelis-Menten Curve + 3 Models */}
        <Interactive.Div
          name="MM Saturation Panel"
          style={{
            backgroundColor: "#f5f5f7",
            border: "1px solid #e0e0e0",
            borderRadius: 24,
            padding: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: displayFont, fontSize: 26, fontWeight: 700, color: "#1d1d1f" }}>
            Curva de Saturación Enzimática (Vmax / Km)
          </div>

          <div style={{ backgroundColor: "#ffffff", border: "1px solid #e0e0e0", borderRadius: 18, padding: 20 }}>
            <svg viewBox="0 0 640 280" style={{ width: "100%", height: 260 }}>
              {/* Target band 10-20 mg/L */}
              <rect x="48" y="100" width="564" height="68" fill="#ecfdf5" rx="6" />
              <line x1="48" y1="100" x2="612" y2="100" stroke="#047857" strokeDasharray="5 5" strokeWidth="2" />
              <line x1="48" y1="168" x2="612" y2="168" stroke="#047857" strokeDasharray="5 5" strokeWidth="2" />
              <text x="64" y="140" fill="#047857" fontSize="15" fontFamily={monoFont} fontWeight="700" textAnchor="start">
                DIANA CORREGIDA: 10 - 20 mg/L
              </text>

              {/* Axes */}
              <line x1="48" y1="248" x2="612" y2="248" stroke="#d2d2d7" strokeWidth="2" />
              <line x1="48" y1="20" x2="48" y2="248" stroke="#d2d2d7" strokeWidth="2" />

              {/* Nonlinear saturation curve */}
              <path
                d="M 48,244 C 180,236 280,214 356,162 C 415,116 456,64 494,24"
                fill="none"
                stroke="#9a4d00"
                strokeWidth="6"
                strokeDasharray="900"
                strokeDashoffset={mmDraw}
                strokeLinecap="round"
              />
              {/* Inflection Warning */}
              <circle cx="442" cy="82" r="9" fill="#c00000" stroke="#ffffff" strokeWidth="3.5" />
              <rect x="462" y="42" width="164" height="32" rx="16" fill="#fef2f2" stroke="#fecaca" />
              <text x="544" y="63" fill="#c00000" fontSize="14" fontFamily={monoFont} fontWeight="700" textAnchor="middle">
                ORDEN 0 (TÓXICO)
              </text>
              <text x="330" y="274" fill="#59595e" fontSize="15" fontFamily={monoFont} textAnchor="middle">
                DOSIS DIARIA (mg/día) →
              </text>
            </svg>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            <div style={{ backgroundColor: "#ffffff", border: "1px solid #e0e0e0", borderRadius: 14, padding: 14 }}>
              <div style={{ fontFamily: monoFont, fontSize: 14, color: "#9a4d00", fontWeight: 700 }}>MODELO 1</div>
              <div style={{ fontSize: 19, fontWeight: 700, color: "#1d1d1f", marginTop: 4 }}>Institucional</div>
              <div style={{ fontSize: 15, color: "#59595e" }}>6 Bandas Peso</div>
            </div>
            <div style={{ backgroundColor: "#ffffff", border: "1px solid #e0e0e0", borderRadius: 14, padding: 14 }}>
              <div style={{ fontFamily: monoFont, fontSize: 14, color: "#9a4d00", fontWeight: 700 }}>MODELO 2</div>
              <div style={{ fontSize: 19, fontWeight: 700, color: "#1d1d1f", marginTop: 4 }}>Consenso + Li</div>
              <div style={{ fontSize: 15, color: "#59595e" }}>Km 4.0 / 6.41</div>
            </div>
            <div style={{ backgroundColor: "#ffffff", border: "1px solid #e0e0e0", borderRadius: 14, padding: 14 }}>
              <div style={{ fontFamily: monoFont, fontSize: 14, color: "#9a4d00", fontWeight: 700 }}>MODELO 3</div>
              <div style={{ fontSize: 19, fontWeight: 700, color: "#1d1d1f", marginTop: 4 }}>Grasela 1983</div>
              <div style={{ fontSize: 15, color: "#59595e" }}>NONMEM n=322</div>
            </div>
          </div>
        </Interactive.Div>

        {/* Right: Winter-Tozer Uremic k=0.1 & CYP2C9 */}
        <Interactive.Div
          name="Winter-Tozer Uremia Panel"
          style={{
            backgroundColor: "#f5f5f7",
            border: "1px solid #e0e0e0",
            borderRadius: 24,
            padding: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily: displayFont, fontSize: 26, fontWeight: 700, color: "#1d1d1f" }}>
              Winter-Tozer Urémico (k = 0.1) y CYP2C9
            </div>
            <div style={{ fontSize: 21, color: "#424245", marginTop: 8, lineHeight: 1.4 }}>
              Albúmina medida obligatoria (sin imputar 4.0 g/dL). Aplica k = 0.1 en diálisis, TRRC o CrCl ≤ 15 mL/min con creatinina real.
            </div>
          </div>

          {/* Dynamic Correction Transformation */}
          <div style={{ backgroundColor: "#ffffff", border: "1px solid #e0e0e0", borderRadius: 18, padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <div>
                <div style={{ fontFamily: monoFont, fontSize: 15, color: "#59595e" }}>NIVEL TOTAL MEDIDO (Alb 2.5 g/dL)</div>
                <div style={{ fontFamily: monoFont, fontSize: 38, fontWeight: 800, color: "#1d1d1f", marginTop: 4 }}>
                  10.0 mg/L
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: monoFont, fontSize: 15, color: "#c00000", fontWeight: 700 }}>TOTAL CORREGIDO (k = 0.1)</div>
                <div style={{ fontFamily: monoFont, fontSize: 48, fontWeight: 800, color: "#c00000", marginTop: 2 }}>
                  {correctedValue.toFixed(1)} mg/L
                </div>
              </div>
            </div>

            <div style={{ height: 14, borderRadius: 9999, backgroundColor: "#e5e5ea", overflow: "hidden", marginTop: 18 }}>
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundColor: "#c00000",
                  transformOrigin: "left",
                  scale: `${barScale} 1`,
                }}
              />
            </div>

            <div
              style={{
                marginTop: 18,
                backgroundColor: "#fffbeb",
                border: "1px solid #fde68a",
                borderRadius: 12,
                padding: "12px 16px",
                fontSize: 18,
                color: "#78350f",
                fontWeight: 600,
              }}
            >
              Aviso clínico: corrección poco fiable en uremia o Alb &lt; 3.0 g/dL. Guiar el ajuste según crisis, nistagmo, ataxia o sedación.
            </div>
          </div>

          {/* CYP2C9 Pills */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            <div style={{ backgroundColor: "#ffffff", border: "1px solid #e0e0e0", borderRadius: 14, padding: 14 }}>
              <div style={{ fontFamily: monoFont, fontSize: 16, fontWeight: 800, color: "#047857" }}>*1/*1 · 1.0x</div>
              <div style={{ fontSize: 15, color: "#59595e", marginTop: 2 }}>Metabolizador normal</div>
            </div>
            <div style={{ backgroundColor: "#ffffff", border: "1px solid #e0e0e0", borderRadius: 14, padding: 14 }}>
              <div style={{ fontFamily: monoFont, fontSize: 16, fontWeight: 800, color: "#9a4d00" }}>*1/*3 · 0.65x</div>
              <div style={{ fontSize: 15, color: "#59595e", marginTop: 2 }}>Intermedio (CPIC)</div>
            </div>
            <div style={{ backgroundColor: "#fef2f2", border: "1px solid #fecaca", borderRadius: 14, padding: 14 }}>
              <div style={{ fontFamily: monoFont, fontSize: 16, fontWeight: 800, color: "#c00000" }}>*3/*3 · 0.45x</div>
              <div style={{ fontSize: 15, color: "#7f1d1d", marginTop: 2 }}>Lento · Alto riesgo</div>
            </div>
          </div>
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
