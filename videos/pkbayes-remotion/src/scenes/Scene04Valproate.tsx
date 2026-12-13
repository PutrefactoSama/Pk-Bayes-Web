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
 * Slide 4 — Narrative-Synced New Valproic Acid Module:
 * Narration: "Ahora incorporamos ácido valproico oral e intravenoso:
 * ajuste mecanístico por albúmina, soporte pediátrico y una alerta crítica
 * ante carbapenémicos que evita escaladas inútiles y protege el aprendizaje de tu hospital."
 *
 * Visual: Real Valproic Acid Concentration Timeline showing sudden -71% crash
 * upon Meropenem/Ertapenem start -> instant Sonner-style Critical Carbapenem Alert
 * blocking useless dose escalation & protecting hospital priors!
 */
export const Scene04Valproate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hAnim = useEmilEnter(0.18, 0.45, 18);
  const subAnim = useEmilEnter(0.5, 0.42, 12);
  const pairAnim = useEmilEnter(2.2, 0.45, 14);
  const guardAnim = useEmilEnter(6.2, 0.45, 14);

  // Timeline clip-path reveal: Day 0..2 stable therapeutic (0.8s -> 4.6s), then crash when carbapenem starts (5.4s -> 8.2s)
  const stableReveal = interpolate(frame, [0.8 * fps, 4.2 * fps], [100, 48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_IN_OUT,
  });
  const crashReveal = interpolate(frame, [5.4 * fps, 8.2 * fps], [48, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_IN_OUT,
  });
  const totalClipRight = frame < 5.4 * fps ? stableReveal : crashReveal;

  const carbLineOpacity = interpolate(frame, [5.2 * fps, 5.7 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_OUT,
  });

  const alertToastAnim = useEmilEnter(7.0, 0.48, 16);

  return (
    <CoolSlideCanvas
      slideNumber={4}
      audioSrc="audio/scene04.mp3"
      accentColor={PK_COLORS.amberBright}
      accentGradient="linear-gradient(90deg, #D97706 0%, #10B981 55%, #0066CC 100%)"
      bottomTag="ÁCIDO VALPROICO ORAL E IV · ALBÚMINA MECANÍSTICA · ALERTA CARBAPENÉMICOS"
      ambientGlowPosition="74% 42%"
      ambientGlowColor="rgba(217, 119, 6, 0.085)"
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "0.92fr 1.08fr",
          gap: 40,
          height: "100%",
          alignItems: "center",
        }}
      >
        {/* LEFT COLUMN: Innovation Copy + Compact Cards + Featured Clinical Safeguard */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <EyebrowPill
            label="Nuevo Módulo · Ácido Valproico"
            color={PK_COLORS.amber}
            bg={PK_COLORS.amberSoft}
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
            <div>Oral e intravenoso.</div>
            <div style={{ color: PK_COLORS.blue }}>Seguridad activa.</div>
          </div>

          <div
            style={{
              ...subAnim,
              fontFamily: bodyFont,
              fontSize: 23,
              lineHeight: 1.44,
              color: PK_COLORS.inkSecondary,
              marginTop: 16,
            }}
          >
            Estimación simultánea de aclaramiento y volumen con protección
            automática frente a interacciones que distorsionan la clínica.
          </div>

          {/* 2 Equal-Height Feature Cards */}
          <div
            style={{
              ...pairAnim,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              alignItems: "stretch",
              gap: 16,
              marginTop: 26,
            }}
          >
            <CraftCard radius={18} style={{ padding: "20px 22px" }}>
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: 12,
                  fontWeight: 700,
                  color: PK_COLORS.emerald,
                  letterSpacing: "0.08em",
                }}
              >
                UNIÓN PROTEICA
              </div>
              <div
                style={{
                  fontFamily: displayFont,
                  fontSize: 21,
                  fontWeight: 700,
                  color: PK_COLORS.ink,
                  marginTop: 8,
                }}
              >
                Ajuste mecanístico por albúmina
              </div>
              <div
                style={{
                  fontSize: 15,
                  color: PK_COLORS.inkMuted,
                  marginTop: 6,
                  lineHeight: 1.4,
                }}
              >
                Calcula unión saturable en hipoalbuminemia y paciente crítico.
              </div>
            </CraftCard>

            <CraftCard radius={18} style={{ padding: "20px 22px" }}>
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: 12,
                  fontWeight: 700,
                  color: PK_COLORS.blue,
                  letterSpacing: "0.08em",
                }}
              >
                COBERTURA CLÍNICA
              </div>
              <div
                style={{
                  fontFamily: displayFont,
                  fontSize: 21,
                  fontWeight: 700,
                  color: PK_COLORS.ink,
                  marginTop: 8,
                }}
              >
                Soporte pediátrico y adulto
              </div>
              <div
                style={{
                  fontSize: 15,
                  color: PK_COLORS.inkMuted,
                  marginTop: 6,
                  lineHeight: 1.4,
                }}
              >
                Modelado oral e intravenoso adaptado por edad y peso.
              </div>
            </CraftCard>
          </div>

          {/* Highlighted Safeguard Card */}
          <div style={{ ...guardAnim, marginTop: 18 }}>
            <CraftCard
              radius={18}
              style={{
                padding: "20px 24px",
                backgroundColor: "#FFFDF7",
                boxShadow:
                  "0 0 0 1px rgba(217, 119, 6, 0.34), 0 10px 28px rgba(217, 119, 6, 0.08)",
                borderLeft: `5px solid ${PK_COLORS.amberBright}`,
              }}
            >
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: 12,
                  fontWeight: 800,
                  color: PK_COLORS.amber,
                  letterSpacing: "0.08em",
                }}
              >
                ALERTA CRÍTICA · INTERACCIÓN CARBAPENÉMICOS
              </div>
              <div
                style={{
                  fontFamily: displayFont,
                  fontSize: 22,
                  fontWeight: 800,
                  color: PK_COLORS.ink,
                  marginTop: 6,
                }}
              >
                Evita escaladas inútiles y protege los priors del centro
              </div>
              <div
                style={{
                  fontSize: 16,
                  color: PK_COLORS.inkSecondary,
                  marginTop: 5,
                  lineHeight: 1.4,
                }}
              >
                Excluye automáticamente episodios con meropenem o ertapenem del
                aprendizaje estadístico del hospital.
              </div>
            </CraftCard>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Valproate x Carbapenem Crash Timeline UI */}
        <CraftCard
          bezel
          bezelBg="rgba(254, 243, 199, 0.52)"
          radius={24}
          style={{ height: 742 }}
        >
          <ClinicalWindowHeader
            title="ÁCIDO VALPROICO · MONITOR DE INTERACCIÓN CLÍNICA"
            badge={frame >= 6.2 * fps ? "⚠ CARBAPENÉMICO DETECTADO" : "RANGO META 50–100 µg/mL"}
            badgeColor={frame >= 6.2 * fps ? PK_COLORS.red : PK_COLORS.emerald}
            badgeBg={frame >= 6.2 * fps ? PK_COLORS.redSoft : PK_COLORS.emeraldSoft}
          />

          <div
            style={{
              flex: 1,
              padding: "20px 26px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            {/* Active Patient Parameter Pills */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {[
                { k: "VÍA", v: "Oral / IV", c: PK_COLORS.blue, bg: PK_COLORS.blueSoft },
                { k: "PERFIL", v: "Pediátrico · Adulto", c: PK_COLORS.violet, bg: PK_COLORS.violetSoft },
                { k: "ALBÚMINA", v: "2,6 g/dL (Mecanístico)", c: PK_COLORS.emerald, bg: PK_COLORS.emeraldSoft },
              ].map((pill) => (
                <div
                  key={pill.k}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    backgroundColor: pill.bg,
                    borderRadius: 999,
                    padding: "6px 14px",
                    boxShadow: `inset 0 0 0 1px ${pill.c}28`,
                  }}
                >
                  <span style={{ fontFamily: monoFont, fontSize: 11, fontWeight: 800, color: pill.c }}>
                    {pill.k}:
                  </span>
                  <span style={{ fontFamily: displayFont, fontSize: 14, fontWeight: 700, color: PK_COLORS.ink }}>
                    {pill.v}
                  </span>
                </div>
              ))}
            </div>

            {/* Live Interaction Timeline Plot SVG */}
            <div
              style={{
                backgroundColor: "#FAFBFD",
                borderRadius: 16,
                padding: "14px 16px 8px",
                boxShadow: "inset 0 0 0 1px rgba(15, 23, 42, 0.06)",
              }}
            >
              <svg viewBox="0 0 800 340" style={{ width: "100%", height: 345 }}>
                <defs>
                  <linearGradient id="valproateDrop" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#047857" />
                    <stop offset="52%" stopColor="#0066CC" />
                    <stop offset="66%" stopColor="#D97706" />
                    <stop offset="100%" stopColor="#DC2626" />
                  </linearGradient>
                </defs>

                {/* Therapeutic Window 50 - 100 ug/mL */}
                <rect x="64" y="42" width="716" height="122" rx="8" fill="#ECFDF5" stroke="#10B981" strokeOpacity="0.32" />
                <text x="768" y="66" textAnchor="end" fill="#047857" fontFamily={monoFont} fontSize="12" fontWeight="700">
                  VENTANA TERAPÉUTICA VALPROICO (50 – 100 µg/mL)
                </text>

                {/* Subtherapeutic Red Alert Zone < 50 ug/mL */}
                <rect x="64" y="176" width="716" height="126" rx="8" fill="#FEF2F2" />
                <rect x="78" y="266" width="352" height="26" rx="6" fill="#FFFFFF" fillOpacity="0.86" />
                <text x="90" y="283" textAnchor="start" fill="#C00000" fontFamily={monoFont} fontSize="12" fontWeight="700">
                  DESPLOME SUBTERAPÉUTICO (&lt; 50 µg/mL)
                </text>

                {/* Axes */}
                <line x1="64" y1="304" x2="780" y2="304" stroke="#CBD5E1" strokeWidth="1.5" />
                <line x1="64" y1="30" x2="64" y2="304" stroke="#CBD5E1" strokeWidth="1.5" />

                <text x="54" y="48" textAnchor="end" fill="#047857" fontFamily={monoFont} fontSize="12" fontWeight="700">100</text>
                <text x="54" y="166" textAnchor="end" fill="#047857" fontFamily={monoFont} fontSize="12" fontWeight="700">50</text>
                <text x="54" y="308" textAnchor="end" fill="#64748B" fontFamily={monoFont} fontSize="12">0</text>

                {[
                  { x: 64, lbl: "Día 1" },
                  { x: 243, lbl: "Día 2" },
                  { x: 422, lbl: "Día 3" },
                  { x: 601, lbl: "Día 4" },
                  { x: 774, lbl: "Día 5" },
                ].map((t) => (
                  <text key={t.lbl} x={t.x} y="328" textAnchor="middle" fill="#64748B" fontFamily={monoFont} fontSize="13" fontWeight="600">
                    {t.lbl}
                  </text>
                ))}

                {/* Carbapenem Start Vertical Marker */}
                <g style={{ opacity: carbLineOpacity }}>
                  <line x1="422" y1="24" x2="422" y2="304" stroke={PK_COLORS.redBright} strokeWidth="2.5" strokeDasharray="6 5" />
                  <rect x="316" y="12" width="212" height="30" rx="8" fill={PK_COLORS.redBright} />
                  <text x="422" y="32" textAnchor="middle" fill="#FFFFFF" fontFamily={monoFont} fontSize="12" fontWeight="800">
                    + MEROPENEM / ERTAPENEM
                  </text>
                </g>

                {/* Valproate Concentration Curve (Stable -> Rapid -71% Drop!) */}
                <g style={{ clipPath: `inset(0 ${totalClipRight}% 0 0)` }}>
                  <path
                    d="M 64 98 C 120 82 175 112 243 96 C 310 80 365 110 422 98 C 466 112 518 228 601 258 C 668 272 722 276 778 278"
                    fill="none"
                    stroke="url(#valproateDrop)"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                  {/* Stable point */}
                  <circle cx="243" cy="96" r="7" fill="#FFFFFF" stroke="#047857" strokeWidth="3.5" />
                  <rect x="176" y="112" width="134" height="26" rx="7" fill="#047857" />
                  <text x="243" y="129" textAnchor="middle" fill="#FFFFFF" fontFamily={monoFont} fontSize="12" fontWeight="700">
                    82 µg/mL ✓
                  </text>

                  {/* Crashed point */}
                  <circle cx="630" cy="264" r="14" fill="#DC2626" opacity="0.2" />
                  <circle cx="630" cy="264" r="7" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2.5" />
                  <rect x="546" y="218" width="168" height="30" rx="8" fill="#C00000" />
                  <text x="630" y="238" textAnchor="middle" fill="#FFFFFF" fontFamily={monoFont} fontSize="13" fontWeight="800">
                    24 µg/mL (−71%)
                  </text>
                </g>
              </svg>
            </div>

            {/* Sonner-Style Critical Decision Banner */}
            <div
              style={{
                ...alertToastAnim,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 18,
                padding: "16px 22px",
                borderRadius: 16,
                backgroundColor: "#FFFBEB",
                boxShadow:
                  "0 0 0 1px rgba(217, 119, 6, 0.36), 0 12px 30px rgba(217, 119, 6, 0.12)",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: monoFont,
                    fontSize: 12,
                    fontWeight: 800,
                    color: PK_COLORS.red,
                    letterSpacing: "0.08em",
                  }}
                >
                  ⚠ INTERACCIÓN MAYOR · NO ESCALAR DOSIS DE VALPROICO
                </div>
                <div
                  style={{
                    fontFamily: displayFont,
                    fontSize: 19,
                    fontWeight: 800,
                    color: PK_COLORS.ink,
                    marginTop: 3,
                  }}
                >
                  Considerar alternativa antibiótica · Caso excluido de priors locales
                </div>
              </div>
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: 13,
                  fontWeight: 800,
                  color: PK_COLORS.emerald,
                  backgroundColor: PK_COLORS.emeraldSoft,
                  padding: "8px 14px",
                  borderRadius: 10,
                  whiteSpace: "nowrap",
                  boxShadow: "inset 0 0 0 1px rgba(4, 120, 87, 0.25)",
                }}
              >
                ✓ PRIORS PROTEGIDOS
              </span>
            </div>
          </div>
        </CraftCard>
      </div>
    </CoolSlideCanvas>
  );
};
