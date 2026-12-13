import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  CoolSlideCanvas,
  CraftCard,
  EMIL_EASE_OUT,
  EyebrowPill,
  PK_COLORS,
  useEmilEnter,
} from "../components/CoolLightPrimitives";
import { bodyFont, displayFont, monoFont } from "../fonts";

/**
 * Slide 5 — Pattern Break (2/3 mark): Executive Header + 3 Narrative-Synced Real Product Mockups
 * Narration: "Haz que cada caso fortalezca a tu equipo. Calibra priors locales por estrato fisiológico,
 * emite informes clínicos imprimibles e inmutables y exporta datos listos para NONMEM en segundos."
 *
 * Visual: 3 tactile PK-Bayes UI Panels showing EXACTLY what is being narrated:
 * 1) Priors Locales por Estrato (Vancomicina: 5 estratos renales | Fenitoína & Valproico: 6 bandas de peso)
 * 2) Informe Clínico Imprimible e Inmutable (mini signed PDF preview with curve + immutable hash seal)
 * 3) Exportación NONMEM directa (monospace CSV preview separated by drug: Vanco · Fenitoína · Valproico)
 */
export const Scene05Institutional: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerAnim = useEmilEnter(0.15, 0.45, 14);
  const p1Anim = useEmilEnter(1.6, 0.48, 16);
  const p2Anim = useEmilEnter(4.8, 0.48, 16);
  const p3Anim = useEmilEnter(7.6, 0.48, 16);

  // Subtle bar fill animation on Panel 1 calibration strata
  const barProgress = interpolate(frame, [2.0 * fps, 4.0 * fps], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_OUT,
  });

  const renalStrata = [
    { name: "ARC (>130)", pct: 86, cases: "n=48" },
    { name: "Normal", pct: 95, cases: "n=112" },
    { name: "ERC Mod.", pct: 74, cases: "n=64" },
    { name: "Hemodiálisis", pct: 62, cases: "n=31" },
    { name: "TRRC UCI", pct: 68, cases: "n=27" },
  ];

  const weightBands = ["<20 kg", "20–40", "40–60", "60–80", "80–100", ">100 kg"];

  const nonmemRows = [
    ["104", "0.0", "1500", ".", "1", "1"],
    ["104", "11.5", ".", "14.2", "0", "0"],
    ["104", "12.0", "1250", ".", "1", "1"],
    ["104", "35.5", ".", "15.1", "0", "0"],
    ["105", "0.0", "1000", ".", "1", "1"],
    ["105", "23.5", ".", "13.8", "0", "0"],
  ];

  return (
    <CoolSlideCanvas
      slideNumber={5}
      audioSrc="audio/scene05.mp3"
      accentColor={PK_COLORS.blue}
      accentGradient="linear-gradient(90deg, #0066CC 0%, #10B981 55%, #6D28D9 100%)"
      bottomTag="PRIORS LOCALES ESTRATIFICADOS · INFORME INMUTABLE · EXPORTACIÓN NONMEM"
      ambientGlowPosition="50% 20%"
      ambientGlowColor="rgba(0, 102, 204, 0.08)"
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          gap: 26,
        }}
      >
        {/* Top Executive Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 32,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <EyebrowPill
              label="Escala Hospitalaria · Gobernanza Clínica"
              color={PK_COLORS.blue}
              bg={PK_COLORS.blueSoft}
            />
            <div
              style={{
                ...headerAnim,
                fontFamily: displayFont,
                fontSize: 60,
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.036em",
                color: PK_COLORS.ink,
              }}
            >
              Calibrado para{" "}
              <span style={{ color: PK_COLORS.blue }}>tu propio hospital.</span>
            </div>
          </div>

          <div
            style={{
              ...headerAnim,
              fontFamily: bodyFont,
              fontSize: 21,
              color: PK_COLORS.inkSecondary,
              maxWidth: 560,
              textAlign: "right",
              lineHeight: 1.4,
            }}
          >
            Cada caso fortalece la precisión local de tu equipo con trazabilidad
            completa y datasets listos para investigación.
          </div>
        </div>

        {/* 3 Narrative-Synced Real Product Mockup Panels */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
            flex: 1,
            minHeight: 0,
          }}
        >
          {/* PANEL 1: Priors Locales por Estrato Fisiológico */}
          <div style={{ ...p1Anim, display: "flex", height: "100%" }}>
            <CraftCard bezel radius={22} style={{ width: "100%", height: "100%" }}>
              <div
                style={{
                  padding: "16px 22px",
                  borderBottom: "1px solid rgba(15, 23, 42, 0.065)",
                  backgroundColor: "#FAFBFD",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: monoFont, fontSize: 13, fontWeight: 800, color: PK_COLORS.blue }}>
                  01 · PRIORS LOCALES
                </span>
                <span style={{ fontFamily: monoFont, fontSize: 12, fontWeight: 700, color: PK_COLORS.blue, backgroundColor: PK_COLORS.blueSoft, padding: "4px 10px", borderRadius: 999 }}>
                  SIN MEZCLAR VÍAS
                </span>
              </div>

              <div
                style={{
                  flex: 1,
                  padding: "20px 22px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: displayFont, fontSize: 23, fontWeight: 800, color: PK_COLORS.ink }}>
                    Calibración por estrato fisiológico
                  </div>
                  <div style={{ fontSize: 15, color: PK_COLORS.inkMuted, marginTop: 4 }}>
                    Aprende de tu población real respetando cada vía de eliminación.
                  </div>
                </div>

                {/* Vancomycin: 5 Renal Strata */}
                <div
                  style={{
                    backgroundColor: "#F8FAFF",
                    borderRadius: 14,
                    padding: "14px 16px",
                    boxShadow: "inset 0 0 0 1px rgba(0, 102, 204, 0.14)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                    <span style={{ fontFamily: monoFont, fontSize: 12, fontWeight: 800, color: PK_COLORS.blue }}>
                      VANCOMICINA
                    </span>
                    <span style={{ fontFamily: monoFont, fontSize: 12, fontWeight: 700, color: PK_COLORS.emerald }}>
                      5 ESTRATOS RENALES
                    </span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {renalStrata.map((s) => (
                      <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ width: 96, fontFamily: monoFont, fontSize: 12, fontWeight: 600, color: PK_COLORS.inkSecondary }}>
                          {s.name}
                        </span>
                        <div style={{ flex: 1, height: 9, borderRadius: 99, backgroundColor: "#E2E8F0", overflow: "hidden" }}>
                          <div
                            style={{
                              width: `${Math.round(s.pct * barProgress)}%`,
                              height: "100%",
                              borderRadius: 99,
                              background: "linear-gradient(90deg, #0066CC 0%, #10B981 100%)",
                            }}
                          />
                        </div>
                        <span style={{ width: 38, textAlign: "right", fontFamily: monoFont, fontSize: 11, fontWeight: 700, color: PK_COLORS.inkMuted }}>
                          {s.cases}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Phenytoin & Valproate: 6 Weight Bands */}
                <div
                  style={{
                    backgroundColor: "#FAF8FF",
                    borderRadius: 14,
                    padding: "14px 16px",
                    boxShadow: "inset 0 0 0 1px rgba(109, 40, 217, 0.14)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                    <span style={{ fontFamily: monoFont, fontSize: 12, fontWeight: 800, color: PK_COLORS.violet }}>
                      FENITOÍNA · VALPROICO
                    </span>
                    <span style={{ fontFamily: monoFont, fontSize: 12, fontWeight: 700, color: PK_COLORS.violet }}>
                      6 BANDAS DE PESO
                    </span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 7 }}>
                    {weightBands.map((b) => (
                      <div
                        key={b}
                        style={{
                          textAlign: "center",
                          padding: "6px 8px",
                          borderRadius: 8,
                          backgroundColor: "#FFFFFF",
                          boxShadow: "inset 0 0 0 1px rgba(109, 40, 217, 0.18)",
                          fontFamily: monoFont,
                          fontSize: 12,
                          fontWeight: 700,
                          color: PK_COLORS.inkSecondary,
                        }}
                      >
                        {b}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CraftCard>
          </div>

          {/* PANEL 2: Informe Clínico Imprimible e Inmutable */}
          <div style={{ ...p2Anim, display: "flex", height: "100%" }}>
            <CraftCard bezel radius={22} style={{ width: "100%", height: "100%" }}>
              <div
                style={{
                  padding: "16px 22px",
                  borderBottom: "1px solid rgba(15, 23, 42, 0.065)",
                  backgroundColor: "#FAFBFD",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: monoFont, fontSize: 13, fontWeight: 800, color: PK_COLORS.emerald }}>
                  02 · INFORME CLÍNICO
                </span>
                <span style={{ fontFamily: monoFont, fontSize: 12, fontWeight: 700, color: PK_COLORS.emerald, backgroundColor: PK_COLORS.emeraldSoft, padding: "4px 10px", borderRadius: 999 }}>
                  PDF INMUTABLE
                </span>
              </div>

              <div
                style={{
                  flex: 1,
                  padding: "20px 22px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 18,
                }}
              >
                <div>
                  <div style={{ fontFamily: displayFont, fontSize: 23, fontWeight: 800, color: PK_COLORS.ink }}>
                    Documentación lista para ficha
                  </div>
                  <div style={{ fontSize: 15, color: PK_COLORS.inkMuted, marginTop: 4 }}>
                    Registro formal imprimible con trazabilidad para auditoría clínica.
                  </div>
                </div>

                {/* Miniature Crisp Clinical PDF Sheet */}
                <div
                  style={{
                    flex: 1,
                    backgroundColor: "#FFFFFF",
                    borderRadius: 14,
                    padding: "18px 20px",
                    boxShadow:
                      "0 0 0 1px rgba(15, 23, 42, 0.1), 0 14px 30px rgba(15, 23, 42, 0.08)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 10,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #E2E8F0", paddingBottom: 10 }}>
                    <div>
                      <div style={{ fontFamily: displayFont, fontSize: 17, fontWeight: 800, color: PK_COLORS.ink }}>
                        Informe Farmacocinético
                      </div>
                      <div style={{ fontFamily: monoFont, fontSize: 11, color: PK_COLORS.inkMuted, marginTop: 2 }}>
                        PK-Bayes CDSS · Caso #UCI-2048
                      </div>
                    </div>
                    <span style={{ fontFamily: monoFont, fontSize: 11, fontWeight: 800, color: PK_COLORS.blue, backgroundColor: PK_COLORS.blueSoft, padding: "5px 10px", borderRadius: 7 }}>
                      VANCOMICINA
                    </span>
                  </div>

                  {/* Patient & Model Context Row */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                    {[
                      { k: "PACIENTE", v: "74 kg · UCI" },
                      { k: "CREATININA", v: "1,2 mg/dL" },
                      { k: "MODELO", v: "Goti 2-Comp" },
                    ].map((m) => (
                      <div key={m.k} style={{ backgroundColor: "#F8FAFC", borderRadius: 8, padding: "7px 10px" }}>
                        <div style={{ fontFamily: monoFont, fontSize: 9.5, fontWeight: 700, color: PK_COLORS.inkSubtle }}>{m.k}</div>
                        <div style={{ fontFamily: monoFont, fontSize: 12, fontWeight: 700, color: PK_COLORS.ink, marginTop: 2 }}>{m.v}</div>
                      </div>
                    ))}
                  </div>

                  {/* Mini Embedded Curve */}
                  <div style={{ backgroundColor: "#F8FAFC", borderRadius: 10, padding: "10px 12px", boxShadow: "inset 0 0 0 1px rgba(15, 23, 42, 0.05)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontFamily: monoFont, fontSize: 10, fontWeight: 700, color: PK_COLORS.blue }}>PERFIL SIMULADO (0–48h)</span>
                      <span style={{ fontFamily: monoFont, fontSize: 10, fontWeight: 700, color: PK_COLORS.emerald }}>EN META ✓</span>
                    </div>
                    <svg viewBox="0 0 320 96" style={{ width: "100%", height: 102 }}>
                      <rect x="8" y="22" width="304" height="40" rx="5" fill="#ECFDF5" stroke="#10B981" strokeOpacity="0.28" />
                      <path
                        d="M 10 86 L 34 20 C 52 44 82 56 112 60 L 132 24 C 156 46 186 56 214 58 L 234 24 C 260 46 288 56 310 58"
                        fill="none"
                        stroke={PK_COLORS.blue}
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                      <circle cx="112" cy="60" r="4.5" fill="#FFFFFF" stroke="#047857" strokeWidth="2.5" />
                      <circle cx="214" cy="58" r="4.5" fill="#FFFFFF" stroke="#047857" strokeWidth="2.5" />
                    </svg>
                  </div>

                  {/* Posterior Parameters Row */}
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: monoFont, fontSize: 11, fontWeight: 700, color: PK_COLORS.inkSecondary, padding: "0 4px" }}>
                    <span>CL: 3,42 L/h</span>
                    <span>V₁: 28,2 L</span>
                    <span>V₂: 41,0 L</span>
                    <span>Valle: 14,1</span>
                  </div>

                  {/* Signed Regimen Summary */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <div style={{ backgroundColor: "#F8FAFF", borderRadius: 10, padding: "9px 12px" }}>
                      <div style={{ fontFamily: monoFont, fontSize: 10, fontWeight: 700, color: PK_COLORS.inkMuted }}>ESQUEMA SUGERIDO</div>
                      <div style={{ fontFamily: displayFont, fontSize: 15, fontWeight: 800, color: PK_COLORS.ink, marginTop: 2 }}>1.250 mg c/12h IV</div>
                    </div>
                    <div style={{ backgroundColor: PK_COLORS.emeraldSoft, borderRadius: 10, padding: "9px 12px" }}>
                      <div style={{ fontFamily: monoFont, fontSize: 10, fontWeight: 700, color: PK_COLORS.emerald }}>EXPOSICIÓN META</div>
                      <div style={{ fontFamily: monoFont, fontSize: 15, fontWeight: 800, color: PK_COLORS.emerald, marginTop: 2 }}>AUC 488 ✓</div>
                    </div>
                  </div>

                  {/* Immutable Seal */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderTop: "1px dashed #CBD5E1",
                      paddingTop: 10,
                    }}
                  >
                    <span style={{ fontFamily: monoFont, fontSize: 11, fontWeight: 700, color: PK_COLORS.emerald }}>
                      ✓ SELLO INMUTABLE · AUDITABLE
                    </span>
                    <span style={{ fontFamily: monoFont, fontSize: 10, color: PK_COLORS.inkSubtle }}>
                      SHA-256 · 14:22
                    </span>
                  </div>
                </div>
              </div>
            </CraftCard>
          </div>

          {/* PANEL 3: Exportación NONMEM Independiente por Fármaco */}
          <div style={{ ...p3Anim, display: "flex", height: "100%" }}>
            <CraftCard bezel radius={22} style={{ width: "100%", height: "100%" }}>
              <div
                style={{
                  padding: "16px 22px",
                  borderBottom: "1px solid rgba(15, 23, 42, 0.065)",
                  backgroundColor: "#FAFBFD",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: monoFont, fontSize: 13, fontWeight: 800, color: PK_COLORS.violet }}>
                  03 · EXPORTACIÓN NONMEM
                </span>
                <span style={{ fontFamily: monoFont, fontSize: 12, fontWeight: 700, color: PK_COLORS.violet, backgroundColor: PK_COLORS.violetSoft, padding: "4px 10px", borderRadius: 999 }}>
                  POR FÁRMACO
                </span>
              </div>

              <div
                style={{
                  flex: 1,
                  padding: "20px 22px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: displayFont, fontSize: 23, fontWeight: 800, color: PK_COLORS.ink }}>
                    Datasets listos en segundos
                  </div>
                  <div style={{ fontSize: 15, color: PK_COLORS.inkMuted, marginTop: 4 }}>
                    Exportación independiente para farmacometría y publicación científica.
                  </div>
                </div>

                {/* 3 Independent Drug Export Tabs */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                  {[
                    { name: "Vancomicina", active: true },
                    { name: "Fenitoína", active: false },
                    { name: "Valproico", active: false },
                  ].map((tab) => (
                    <div
                      key={tab.name}
                      style={{
                        textAlign: "center",
                        padding: "8px 6px",
                        borderRadius: 10,
                        backgroundColor: tab.active ? PK_COLORS.violet : "#F1F5F9",
                        color: tab.active ? "#FFFFFF" : PK_COLORS.inkSecondary,
                        fontFamily: monoFont,
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      {tab.name}
                    </div>
                  ))}
                </div>

                {/* Crisp NONMEM CSV Table Preview */}
                <div
                  style={{
                    backgroundColor: "#F8FAFC",
                    borderRadius: 14,
                    padding: "14px 16px",
                    boxShadow: "inset 0 0 0 1px rgba(15, 23, 42, 0.08)",
                    fontFamily: monoFont,
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: PK_COLORS.violet,
                      marginBottom: 10,
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <span>vancomicina_nonmem.csv</span>
                    <span>UTF-8 · ESTÁNDAR</span>
                  </div>

                  {/* Header Row */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(6, 1fr)",
                      fontSize: 11,
                      fontWeight: 800,
                      color: PK_COLORS.ink,
                      borderBottom: "1px solid #CBD5E1",
                      paddingBottom: 6,
                      marginBottom: 6,
                    }}
                  >
                    {["ID", "TIME", "AMT", "DV", "EVID", "MDV"].map((col) => (
                      <span key={col}>{col}</span>
                    ))}
                  </div>

                  {/* Data Rows */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {nonmemRows.map((row, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(6, 1fr)",
                          fontSize: 12,
                          fontWeight: 600,
                          color: row[4] === "0" ? PK_COLORS.blue : PK_COLORS.inkSecondary,
                          backgroundColor: row[4] === "0" ? "#EFF6FF" : "transparent",
                          borderRadius: 4,
                          padding: "3px 2px",
                        }}
                      >
                        {row.map((cell, ci) => (
                          <span key={ci}>{cell}</span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: 12,
                    backgroundColor: PK_COLORS.violetSoft,
                    fontFamily: monoFont,
                    fontSize: 12,
                    fontWeight: 700,
                    color: PK_COLORS.violet,
                  }}
                >
                  <span>✓ 1 CLIC → NONMEM / MONOLIX / R</span>
                  <span>.CSV</span>
                </div>
              </div>
            </CraftCard>
          </div>
        </div>
      </div>
    </CoolSlideCanvas>
  );
};
