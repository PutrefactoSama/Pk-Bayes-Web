import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { bodyFont, displayFont, monoFont } from "../fonts";

/**
 * Official PK-Bayes Cool-White Palette (synced with assets/css/styles.css & app.pk-bayes.com v3.5)
 */
export const PK_COLORS = {
  canvas: "#F4F7FB",
  canvasAlt: "#F5F5F7",
  card: "#FFFFFF",
  surfaceSubtle: "#F8FAFC",
  bezelShell: "rgba(226, 234, 246, 0.58)",

  // Ink Hierarchy (WCAG AAA on cool white)
  ink: "#1D1D1F",
  inkSecondary: "#424245",
  inkMuted: "#59595E",
  inkSubtle: "#6E7681",

  // Hairlines & Emil Shadow Borders
  hairline: "rgba(15, 23, 42, 0.08)",
  hairlineSoft: "rgba(15, 23, 42, 0.055)",
  cardShadow:
    "0 0 0 1px rgba(15, 23, 42, 0.065), 0 1px 2px rgba(15, 23, 42, 0.04), 0 12px 32px rgba(15, 23, 42, 0.055)",
  toastShadow:
    "0 0 0 1px rgba(15, 23, 42, 0.08), 0 16px 40px rgba(15, 23, 42, 0.11)",

  // Official App Semantic Accents
  blue: "#0066CC",
  blueBright: "#0071E3",
  blueSoft: "#E8F2FF",
  blueMist: "#F2F7FF",

  emerald: "#047857",
  emeraldBright: "#10B981",
  emeraldSoft: "#ECFDF5",

  violet: "#6D28D9",
  violetDeep: "#5B21B6",
  violetSoft: "#F3E8FF",

  amber: "#9A4D00",
  amberBright: "#D97706",
  amberSoft: "#FFFBEB",

  red: "#C00000",
  redBright: "#DC2626",
  redSoft: "#FEF2F2",
} as const;

/**
 * Emil Kowalski Custom Easing Curves (emil-design-eng §3)
 * - EMIL_EASE_OUT: Strong ease-out for entering elements (snappy, responsive, never sluggish)
 * - EMIL_EASE_IN_OUT: Strong ease-in-out for on-screen movement & curve morphs
 * - EMIL_EASE_DRAWER: iOS-like drawer/sheet spring feel
 */
export const EMIL_EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
export const EMIL_EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);
export const EMIL_EASE_DRAWER = Easing.bezier(0.32, 0.72, 0, 1);

/**
 * Helper: Emil Kowalski entrance animation (NEVER scale(0); always scale(0.95+) + subtle translateY + opacity)
 */
export const useEmilEnter = (delaySec: number, durationSec = 0.45, offsetY = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = delaySec * fps;
  const end = (delaySec + durationSec) * fps;

  const opacity = interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_OUT,
  });
  const y = interpolate(frame, [start, end], [offsetY, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_OUT,
  });
  const scale = interpolate(frame, [start, end], [0.96, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_OUT,
  });
  const blur = interpolate(frame, [start, start + durationSec * 0.65 * fps], [2.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EMIL_EASE_OUT,
  });

  return {
    opacity,
    transform: `translateY(${y}px) scale(${scale})`,
    filter: blur > 0.08 ? `blur(${blur.toFixed(2)}px)` : undefined,
  };
};

interface CoolSlideCanvasProps {
  slideNumber: number;
  totalSlides?: number;
  audioSrc: string;
  accentColor: string;
  accentGradient: string;
  bottomTag: string;
  ambientGlowPosition?: string;
  ambientGlowColor?: string;
  children: React.ReactNode;
}

export const CoolSlideCanvas: React.FC<CoolSlideCanvasProps> = ({
  slideNumber,
  totalSlides = 6,
  audioSrc,
  accentColor,
  accentGradient,
  bottomTag,
  ambientGlowPosition = "82% 24%",
  ambientGlowColor = "rgba(0, 102, 204, 0.075)",
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Linear motion reserved strictly for constant progress indicator (emil-design-eng §3)
  const slideProgress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PK_COLORS.canvas,
        fontFamily: bodyFont,
        color: PK_COLORS.ink,
        fontVariantNumeric: "tabular-nums",
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile(audioSrc)} from={8} />

      {/* Cool Clinical Porcelain Radial Atmosphere */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${ambientGlowPosition}, ${ambientGlowColor} 0%, rgba(244, 247, 251, 0) 54%), linear-gradient(180deg, #F8FAFE 0%, #F4F7FB 54%, #EEF3F9 100%)`,
        }}
      />

      {/* Precision Micro-Dot Scientific Grid (Ultra-Restrained) */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(15, 23, 42, 0.048) 1.15px, transparent 1.15px)",
          backgroundSize: "32px 32px",
          opacity: 0.55,
        }}
      />

      {/* Top Floating Brand & Progress Header */}
      <div
        style={{
          position: "absolute",
          top: 38,
          left: 72,
          right: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 13,
            padding: "7px 18px 7px 9px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.92)",
            boxShadow:
              "0 0 0 1px rgba(15, 23, 42, 0.07), 0 6px 20px rgba(15, 23, 42, 0.045)",
          }}
        >
          <Img
            src={staticFile("img/logo-icon-256.png")}
            style={{
              width: 36,
              height: 36,
              borderRadius: 9,
            }}
          />
          <div style={{ display: "flex", alignItems: "baseline", gap: 9 }}>
            <span
              style={{
                fontFamily: displayFont,
                fontSize: 21,
                fontWeight: 800,
                color: PK_COLORS.ink,
                letterSpacing: "-0.025em",
              }}
            >
              PK-Bayes
            </span>
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 13,
                fontWeight: 700,
                color: PK_COLORS.blue,
                letterSpacing: "0.07em",
              }}
            >
              CDSS v3.5
            </span>
          </div>
        </div>

        {/* Slide Index Pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "9px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.92)",
            boxShadow:
              "0 0 0 1px rgba(15, 23, 42, 0.07), 0 6px 20px rgba(15, 23, 42, 0.04)",
          }}
        >
          <div style={{ display: "flex", gap: 6 }}>
            {Array.from({ length: totalSlides }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: i + 1 === slideNumber ? 22 : 7,
                  height: 7,
                  borderRadius: 999,
                  backgroundColor:
                    i + 1 === slideNumber ? accentColor : "rgba(15, 23, 42, 0.13)",
                }}
              />
            ))}
          </div>
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 14,
              fontWeight: 700,
              color: PK_COLORS.inkMuted,
              letterSpacing: "0.06em",
            }}
          >
            0{slideNumber} / 0{totalSlides}
          </span>
        </div>
      </div>

      {/* Main Content Stage */}
      <div
        style={{
          position: "absolute",
          top: 112,
          bottom: 80,
          left: 72,
          right: 72,
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </div>

      {/* Bottom Editorial Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 28,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          gap: 9,
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 14,
              fontWeight: 600,
              color: PK_COLORS.inkMuted,
              letterSpacing: "0.06em",
            }}
          >
            {bottomTag}
          </span>
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 14,
              fontWeight: 700,
              color: accentColor,
              letterSpacing: "0.06em",
            }}
          >
            PK-BAYES.COM · PRUEBA GRATIS 30 DÍAS
          </span>
        </div>

        <div
          style={{
            width: "100%",
            height: 3.5,
            borderRadius: 999,
            backgroundColor: "rgba(15, 23, 42, 0.08)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${slideProgress}%`,
              height: "100%",
              background: accentGradient,
              borderRadius: 999,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Tactile Emil Kowalski Surface Card — hairline box-shadow instead of heavy borders
 */
interface CraftCardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  bezel?: boolean;
  bezelBg?: string;
  radius?: number;
}

export const CraftCard: React.FC<CraftCardProps> = ({
  children,
  style,
  bezel = false,
  bezelBg = PK_COLORS.bezelShell,
  radius = 22,
}) => {
  if (bezel) {
    return (
      <div
        style={{
          backgroundColor: bezelBg,
          borderRadius: radius + 7,
          padding: 7,
          boxShadow:
            "0 0 0 1px rgba(15, 23, 42, 0.065), 0 18px 44px rgba(15, 23, 42, 0.065)",
          ...style,
        }}
      >
        <div
          style={{
            backgroundColor: PK_COLORS.card,
            borderRadius: radius,
            boxShadow:
              "0 0 0 1px rgba(15, 23, 42, 0.04), inset 0 1px 0 rgba(255, 255, 255, 1)",
            height: "100%",
            width: "100%",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: PK_COLORS.card,
        borderRadius: radius,
        boxShadow: PK_COLORS.cardShadow,
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const EyebrowPill: React.FC<{
  label: string;
  color: string;
  bg: string;
  delaySec?: number;
}> = ({ label, color, bg, delaySec = 0.08 }) => {
  const anim = useEmilEnter(delaySec, 0.4, 10);

  return (
    <div
      style={{
        ...anim,
        display: "inline-flex",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 9,
        padding: "7px 16px",
        borderRadius: 999,
        backgroundColor: bg,
        boxShadow: `inset 0 0 0 1px ${color}2B`,
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: 999,
          backgroundColor: color,
        }}
      />
      <span
        style={{
          fontFamily: monoFont,
          fontSize: 14,
          fontWeight: 700,
          color,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
    </div>
  );
};

/**
 * Clean macOS/Clinical App Window Top Bar for Real PK-Bayes UI Visuals
 */
export const ClinicalWindowHeader: React.FC<{
  title: string;
  badge?: string;
  badgeColor?: string;
  badgeBg?: string;
}> = ({
  title,
  badge,
  badgeColor = PK_COLORS.blue,
  badgeBg = PK_COLORS.blueSoft,
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "16px 24px",
      borderBottom: "1px solid rgba(15, 23, 42, 0.065)",
      backgroundColor: "#FAFBFD",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ display: "flex", gap: 7 }}>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: "#E2E8F0",
          }}
        />
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: "#E2E8F0",
          }}
        />
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: "#E2E8F0",
          }}
        />
      </div>
      <span
        style={{
          fontFamily: monoFont,
          fontSize: 14,
          fontWeight: 700,
          color: PK_COLORS.inkSecondary,
          letterSpacing: "0.04em",
        }}
      >
        {title}
      </span>
    </div>
    {badge && (
      <span
        style={{
          fontFamily: monoFont,
          fontSize: 13,
          fontWeight: 700,
          color: badgeColor,
          backgroundColor: badgeBg,
          boxShadow: `inset 0 0 0 1px ${badgeColor}28`,
          padding: "5px 13px",
          borderRadius: 999,
        }}
      >
        {badge}
      </span>
    )}
  </div>
);
