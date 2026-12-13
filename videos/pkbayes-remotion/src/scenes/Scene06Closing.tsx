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

export const Scene06Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const testsCount = Math.round(
    interpolate(frame, [0.8 * fps, 3.2 * fps], [0, 1077], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    })
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f5f5f7",
        fontFamily: bodyFont,
        padding: "84px 112px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <Audio src={staticFile("audio/scene06.mp3")} from={8} />

      <Interactive.Div
        name="Closing Brand Lockup"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          opacity: interpolate(frame, [0, 0.8 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 0.8 * fps], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 200 }),
            output: "perceptual-scale",
          }),
        }}
      >
        <Img
          name="Closing Logo"
          src={staticFile("img/logo-icon-512.png")}
          style={{ width: 82, height: 82, borderRadius: 20 }}
        />
        <div style={{ textAlign: "left" }}>
          <div style={{ fontFamily: displayFont, fontSize: 48, fontWeight: 800, color: "#1d1d1f", letterSpacing: "-0.03em" }}>
            PK-Bayes <span style={{ color: "#0066cc" }}>CDSS v3.5</span>
          </div>
          <div style={{ fontFamily: monoFont, fontSize: 18, color: "#59595e", letterSpacing: "0.08em" }}>
            PRECISION DOSING &amp; PHARMACOMETRICS
          </div>
        </div>
      </Interactive.Div>

      {/* Main Closing Statement */}
      <Interactive.Div
        name="Closing Headline"
        style={{
          fontFamily: displayFont,
          fontSize: 74,
          fontWeight: 800,
          color: "#1d1d1f",
          letterSpacing: "-0.03em",
          lineHeight: 1.08,
          maxWidth: 1420,
          marginTop: 40,
          opacity: interpolate(frame, [0.5 * fps, 1.3 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.5 * fps, 1.3 * fps], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Tres fármacos críticos. <span style={{ color: "#0066cc" }}>Rigor auditado.</span>
      </Interactive.Div>

      {/* Verification Strip */}
      <Interactive.Div
        name="Audit Metrics Row"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 24,
          width: "100%",
          maxWidth: 1320,
          marginTop: 44,
          opacity: interpolate(frame, [1.2 * fps, 2.2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ backgroundColor: "#ffffff", border: "1px solid #e0e0e0", borderRadius: 22, padding: "24px 28px" }}>
          <div style={{ fontFamily: monoFont, fontSize: 48, fontWeight: 800, color: "#0066cc" }}>{testsCount}</div>
          <div style={{ fontSize: 20, fontWeight: 600, color: "#424245", marginTop: 4 }}>Pruebas automatizadas (658 back · 419 front)</div>
        </div>
        <div style={{ backgroundColor: "#ffffff", border: "1px solid #e0e0e0", borderRadius: 22, padding: "24px 28px" }}>
          <div style={{ fontFamily: monoFont, fontSize: 48, fontWeight: 800, color: "#047857" }}>10</div>
          <div style={{ fontSize: 20, fontWeight: 600, color: "#424245", marginTop: 4 }}>Modelos PopPK + Validación Retrospectiva</div>
        </div>
        <div style={{ backgroundColor: "#ffffff", border: "1px solid #e0e0e0", borderRadius: 22, padding: "24px 28px" }}>
          <div style={{ fontFamily: monoFont, fontSize: 48, fontWeight: 800, color: "#6d28d9" }}>15 días</div>
          <div style={{ fontSize: 20, fontWeight: 600, color: "#424245", marginTop: 4 }}>Prueba clínica gratuita sin tarjeta</div>
        </div>
      </Interactive.Div>

      {/* Primary Apple Action Blue Pill CTA */}
      <Interactive.Div
        name="Primary CTA Pill"
        style={{
          marginTop: 48,
          backgroundColor: "#0066cc",
          color: "#ffffff",
          borderRadius: 9999,
          padding: "24px 56px",
          fontFamily: displayFont,
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: "-0.01em",
          opacity: interpolate(frame, [2.4 * fps, 3.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [2.4 * fps, 3.4 * fps], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 200 }),
            output: "perceptual-scale",
          }),
        }}
      >
        Comienza tu evaluación en pk-bayes.com →
      </Interactive.Div>
    </AbsoluteFill>
  );
};
