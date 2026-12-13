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

export const Scene05Institutional: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
      <Audio src={staticFile("audio/scene05.mp3")} from={8} />

      {/* Header */}
      <Interactive.Div
        name="Institutional Header"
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
        <span
          style={{
            fontFamily: monoFont,
            fontSize: 18,
            fontWeight: 700,
            color: "#0066cc",
            backgroundColor: "#eff6ff",
            border: "1px solid #bfdbfe",
            borderRadius: 9999,
            padding: "8px 20px",
          }}
        >
          GOBERNANZA CLÍNICA · APRENDIZAJE DUAL &amp; POPPK
        </span>
        <span style={{ fontFamily: monoFont, fontSize: 18, color: "#59595e" }}>05 / 06</span>
      </Interactive.Div>

      {/* Headline */}
      <Interactive.Div
        name="Institutional Headline"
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
            fontSize: 62,
            fontWeight: 800,
            color: "#1d1d1f",
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
          }}
        >
          Cada fármaco aprende por su propia vía. <span style={{ color: "#0066cc" }}>Un DataSet NONMEM por fármaco.</span>
        </div>
      </Interactive.Div>

      {/* 3 Pillars Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1.1fr",
          gap: 26,
          flex: 1,
          marginTop: 28,
        }}
      >
        {/* Pillar 1: 5 VFG Strata */}
        <Interactive.Div
          name="Renal Strata Card"
          style={{
            backgroundColor: "#f5f5f7",
            border: "1px solid #e0e0e0",
            borderRadius: 24,
            padding: 28,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: interpolate(frame, [0.8 * fps, 1.7 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [0.8 * fps, 1.7 * fps], ["0px 24px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <div>
            <span style={{ fontFamily: monoFont, fontSize: 15, fontWeight: 700, color: "#0066cc", backgroundColor: "#eff6ff", padding: "6px 14px", borderRadius: 9999 }}>
              VANCOMICINA · VÍA RENAL
            </span>
            <div style={{ fontFamily: displayFont, fontSize: 30, fontWeight: 800, color: "#1d1d1f", marginTop: 16 }}>
              5 Estratos de VFG por Tramo
            </div>
            <div style={{ fontSize: 19, color: "#424245", marginTop: 10, lineHeight: 1.45 }}>
              Shrinkage continuo n/(n+10) desde 10 pacientes únicos. Cada tramo de creatinina usa el coeficiente de su propio estrato.
            </div>
            <div style={{ marginTop: 22, backgroundColor: "#ffffff", border: "1px solid #e0e0e0", borderRadius: 16, padding: "16px 18px" }}>
              <div style={{ fontFamily: monoFont, fontSize: 14, color: "#0066cc", fontWeight: 700 }}>CALIBRACIÓN ADAPTATIVA</div>
              <div style={{ fontFamily: monoFont, fontSize: 22, fontWeight: 800, color: "#1d1d1f", marginTop: 6 }}>peso_local = n / (n + 10)</div>
              <div style={{ fontSize: 16, color: "#59595e", marginTop: 6 }}>Excluye al propio paciente (leave-one-out) y audita MPE / RMSE.</div>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18 }}>
            {["< 15", "15 - 29", "30 - 59", "60 - 89", ">= 90 mL/min"].map((label) => (
              <span
                key={label}
                style={{
                  fontFamily: monoFont,
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#1d1d1f",
                  backgroundColor: "#ffffff",
                  border: "1px solid #e0e0e0",
                  borderRadius: 9999,
                  padding: "6px 14px",
                }}
              >
                {label}
              </span>
            ))}
          </div>
        </Interactive.Div>

        {/* Pillar 2: 6 Weight Bands */}
        <Interactive.Div
          name="Weight Bands Card"
          style={{
            backgroundColor: "#f5f5f7",
            border: "1px solid #e0e0e0",
            borderRadius: 24,
            padding: 28,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: interpolate(frame, [2.0 * fps, 2.9 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [2.0 * fps, 2.9 * fps], ["0px 24px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <div>
            <span style={{ fontFamily: monoFont, fontSize: 15, fontWeight: 700, color: "#6d28d9", backgroundColor: "#f5f3ff", padding: "6px 14px", borderRadius: 9999 }}>
              FENITOÍNA &amp; VALPROICO
            </span>
            <div style={{ fontFamily: displayFont, fontSize: 30, fontWeight: 800, color: "#1d1d1f", marginTop: 16 }}>
              6 Bandas Alométricas de Peso
            </div>
            <div style={{ fontSize: 19, color: "#424245", marginTop: 10, lineHeight: 1.45 }}>
              Bases separadas para Vmax (fenitoína) y CL/F + V/F (valproico), desde pediatría hasta obesidad sin mezclar cohortes.
            </div>
            <div style={{ marginTop: 22, backgroundColor: "#ffffff", border: "1px solid #e0e0e0", borderRadius: 16, padding: "16px 18px" }}>
              <div style={{ fontFamily: monoFont, fontSize: 14, color: "#6d28d9", fontWeight: 700 }}>BASES INDEPENDIENTES</div>
              <div style={{ fontFamily: monoFont, fontSize: 22, fontWeight: 800, color: "#1d1d1f", marginTop: 6 }}>Vmax · CL/F · V/F por kg</div>
              <div style={{ fontSize: 16, color: "#59595e", marginTop: 6 }}>Valproico blinda su prior excluyendo casos con carbapenémicos.</div>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18 }}>
            {["< 20 kg", "20 - 39.9", "40 - 59.9", "60 - 79.9", "80 - 99.9", ">= 100 kg"].map((label) => (
              <span
                key={label}
                style={{
                  fontFamily: monoFont,
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#1d1d1f",
                  backgroundColor: "#ffffff",
                  border: "1px solid #e0e0e0",
                  borderRadius: 9999,
                  padding: "6px 14px",
                }}
              >
                {label}
              </span>
            ))}
          </div>
        </Interactive.Div>

        {/* Pillar 3: Immutable Report + NONMEM Export */}
        <Interactive.Div
          name="NONMEM Export Card"
          style={{
            backgroundColor: "#1d1d1f",
            borderRadius: 24,
            padding: 28,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            color: "#ffffff",
            opacity: interpolate(frame, [3.4 * fps, 4.4 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [3.4 * fps, 4.4 * fps], ["0px 24px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <div>
            <span style={{ fontFamily: monoFont, fontSize: 15, fontWeight: 700, color: "#6ee7b7" }}>
              INFORME INMUTABLE &amp; NONMEM
            </span>
            <div style={{ fontFamily: displayFont, fontSize: 28, fontWeight: 800, marginTop: 10 }}>
              Matrices limpias sin dosis omitidas
            </div>
            <div
              style={{
                marginTop: 18,
                backgroundColor: "#2c2c2e",
                borderRadius: 16,
                padding: 18,
                fontFamily: monoFont,
                fontSize: 15,
                lineHeight: 1.65,
                color: "#e5e5ea",
              }}
            >
              <div style={{ color: "#60a5fa", fontWeight: 700 }}># dataset_institucional_valproate.csv</div>
              <div>$SUBROUTINES ADVAN2 TRANS2</div>
              <div>ID,TIME,DV,AMT,EVID,CMT,ALB,BAND,CARBA</div>
              <div>104,0.0,-99,750,1,1,3.4,4,0</div>
              <div>104,12.0,73.9,0,0,2,3.4,4,0</div>
              <div style={{ color: "#6ee7b7", marginTop: 6 }}># -99 = no registrado · 0 imputación</div>
            </div>
          </div>

          <div style={{ fontSize: 18, color: "#d2d2d7", marginTop: 14 }}>
            Informe imprimible por fármaco con snapshot congelado y zona horaria real (DST).
          </div>
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
