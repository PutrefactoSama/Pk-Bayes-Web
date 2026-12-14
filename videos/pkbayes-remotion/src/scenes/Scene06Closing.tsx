import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import {
  CraftCard,
  EMIL_EASE_OUT,
  PK_COLORS,
  useEmilEnter,
} from "../components/CoolLightPrimitives";
import { bodyFont, displayFont, monoFont } from "../fonts";

/**
 * Slide 6 — Centered Cool-White Emil Kowalski Grand Finale:
 * Narration: "Respaldado por más de mil setenta pruebas automatizadas y validación retrospectiva real.
 * Eleva el estándar clínico de tu equipo hoy: prueba PK-Bayes gratis durante treinta días en pk-bayes punto com."
 *
 * Strictly accurate: 3 fármacos críticos (Vancomicina · Fenitoína · Ácido Valproico).
 */
export const Scene06Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const testsCount = Math.round(
    interpolate(frame, [0.5 * fps, 2.8 * fps], [0, 1077], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EMIL_EASE_OUT,
    })
  );

  const lockupAnim = useEmilEnter(0.1, 0.45, 14);
  const pillsAnim = useEmilEnter(0.45, 0.45, 12);
  const headlineAnim = useEmilEnter(0.75, 0.48, 18);
  const cardsAnim = useEmilEnter(1.25, 0.48, 16);
  const ctaAnim = useEmilEnter(4.4, 0.48, 14);

  const arrowNudge = interpolate(
    Math.sin(Math.max(0, frame - 5.0 * fps) * 0.1),
    [-1, 1],
    [-2, 4]
  );

  const drugs = [
    { name: "Vancomicina", sub: "5 modelos · AKI · HD · TRRC", color: PK_COLORS.emerald, bg: PK_COLORS.emeraldSoft },
    { name: "Fenitoína", sub: "18× · CYP2C9 · Winter-Tozer k=0,1", color: PK_COLORS.violet, bg: PK_COLORS.violetSoft },
    { name: "Ácido Valproico", sub: "Oral/IV · Albúmina · Carbapenémicos", color: PK_COLORS.amber, bg: PK_COLORS.amberSoft },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PK_COLORS.canvas,
        fontFamily: bodyFont,
        fontVariantNumeric: "tabular-nums",
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile("audio/scene06.mp3")} from={8} />

      {/* Ultra-Clean Cool Porcelain Atmosphere */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 18%, rgba(0, 102, 204, 0.11) 0%, rgba(244, 247, 251, 0) 56%), linear-gradient(180deg, #F8FAFE 0%, #F4F7FB 55%, #ECF2FA 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(15, 23, 42, 0.045) 1.15px, transparent 1.15px)",
          backgroundSize: "32px 32px",
          opacity: 0.55,
        }}
      />

      {/* Centered Product Finale Stack */}
      <AbsoluteFill
        style={{
          padding: "70px 108px 64px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          zIndex: 10,
        }}
      >
        {/* Brand Lockup */}
        <div style={lockupAnim}>
          <CraftCard
            bezel
            radius={20}
            style={{ display: "inline-block" }}
          >
            <div
              style={{
                padding: "12px 26px 12px 16px",
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <Img
                src={staticFile("img/logo-icon-512.png")}
                style={{ width: 62, height: 62, borderRadius: 15 }}
              />
              <div style={{ textAlign: "left" }}>
                <div
                  style={{
                    fontFamily: displayFont,
                    fontSize: 38,
                    fontWeight: 800,
                    color: PK_COLORS.ink,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.05,
                  }}
                >
                  PK-Bayes <span style={{ color: PK_COLORS.blue }}>CDSS v3.5</span>
                </div>
                <div
                  style={{
                    fontFamily: monoFont,
                    fontSize: 13,
                    fontWeight: 600,
                    color: PK_COLORS.inkMuted,
                    letterSpacing: "0.1em",
                    marginTop: 4,
                  }}
                >
                  PRECISION DOSING &amp; PHARMACOMETRICS
                </div>
              </div>
            </div>
          </CraftCard>
        </div>

        {/* 3 Real Clinical Modules Strip */}
        <div
          style={{
            ...pillsAnim,
            display: "flex",
            gap: 16,
            marginTop: 28,
          }}
        >
          {drugs.map((d) => (
            <div
              key={d.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                backgroundColor: "#FFFFFF",
                boxShadow:
                  "0 0 0 1px rgba(15, 23, 42, 0.075), 0 6px 20px rgba(15, 23, 42, 0.045)",
                borderRadius: 999,
                padding: "10px 20px",
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: d.color,
                }}
              />
              <span
                style={{
                  fontFamily: displayFont,
                  fontSize: 18,
                  fontWeight: 800,
                  color: PK_COLORS.ink,
                }}
              >
                {d.name}
              </span>
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: 13,
                  fontWeight: 600,
                  color: d.color,
                  backgroundColor: d.bg,
                  padding: "3px 10px",
                  borderRadius: 999,
                }}
              >
                {d.sub}
              </span>
            </div>
          ))}
        </div>

        {/* Hero Headline */}
        <div
          style={{
            ...headlineAnim,
            fontFamily: displayFont,
            fontSize: 74,
            fontWeight: 800,
            color: PK_COLORS.ink,
            letterSpacing: "-0.036em",
            lineHeight: 1.06,
            marginTop: 34,
          }}
        >
          <div>Eleva el estándar clínico</div>
          <div style={{ color: PK_COLORS.blue }}>de tu equipo hoy.</div>
        </div>

        {/* 3 Audited Proof Metric Cards */}
        <div
          style={{
            ...cardsAnim,
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
            width: "100%",
            maxWidth: 1380,
            marginTop: 38,
          }}
        >
          <CraftCard bezel radius={20}>
            <div style={{ padding: "26px 28px" }}>
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: 52,
                  fontWeight: 800,
                  color: PK_COLORS.blue,
                }}
              >
                {testsCount.toLocaleString("es-CL")}+
              </div>
              <div
                style={{
                  fontSize: 19,
                  fontWeight: 700,
                  color: PK_COLORS.ink,
                  marginTop: 6,
                }}
              >
                Pruebas automatizadas auditadas
              </div>
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: 13,
                  color: PK_COLORS.inkMuted,
                  marginTop: 4,
                }}
              >
                658 backend · 419 frontend
              </div>
            </div>
          </CraftCard>

          <CraftCard bezel radius={20}>
            <div style={{ padding: "26px 28px" }}>
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: 52,
                  fontWeight: 800,
                  color: PK_COLORS.emerald,
                }}
              >
                3 fármacos
              </div>
              <div
                style={{
                  fontSize: 19,
                  fontWeight: 700,
                  color: PK_COLORS.ink,
                  marginTop: 6,
                }}
              >
                Validación retrospectiva clínica real
              </div>
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: 13,
                  color: PK_COLORS.inkMuted,
                  marginTop: 4,
                }}
              >
                Vancomicina · Fenitoína · Valproico
              </div>
            </div>
          </CraftCard>

          <CraftCard bezel radius={20}>
            <div style={{ padding: "26px 28px" }}>
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: 52,
                  fontWeight: 800,
                  color: PK_COLORS.violet,
                }}
              >
                30 días
              </div>
              <div
                style={{
                  fontSize: 19,
                  fontWeight: 700,
                  color: PK_COLORS.ink,
                  marginTop: 6,
                }}
              >
                Evaluación gratuita sin tarjeta
              </div>
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: 13,
                  color: PK_COLORS.inkMuted,
                  marginTop: 4,
                }}
              >
                Acceso inmediato en la nube
              </div>
            </div>
          </CraftCard>
        </div>

        {/* Button-in-Button Tactile CTA Pill */}
        <div
          style={{
            ...ctaAnim,
            marginTop: 44,
            display: "inline-flex",
            alignItems: "center",
            gap: 24,
            background: "linear-gradient(90deg, #0066CC 0%, #0071E3 100%)",
            color: "#FFFFFF",
            borderRadius: 9999,
            padding: "14px 16px 14px 44px",
            boxShadow:
              "0 0 0 1px rgba(0, 102, 204, 0.25), 0 20px 50px rgba(0, 102, 204, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.28)",
          }}
        >
          <span
            style={{
              fontFamily: displayFont,
              fontSize: 32,
              fontWeight: 800,
              letterSpacing: "-0.015em",
            }}
          >
            Prueba PK-Bayes gratis en pk-bayes.com
          </span>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.32)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
              transform: `translateX(${arrowNudge}px)`,
            }}
          >
            →
          </div>
        </div>

        <div
          style={{
            ...ctaAnim,
            marginTop: 22,
            fontFamily: monoFont,
            fontSize: 15,
            fontWeight: 600,
            color: PK_COLORS.inkMuted,
            letterSpacing: "0.08em",
          }}
        >
          WWW.PK-BAYES.COM · ACCESO INMEDIATO PARA EQUIPOS CLÍNICOS
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
