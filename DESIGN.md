---
name: PK-Bayes Apple Clinical Precision Design System
description: Apple Human Interface Guidelines specification (from awesome-design-md) adapted for Bayesian Clinical Pharmacometrics, Multi-Drug TDM (Vancomycin, Phenytoin, Valproic Acid), and Institutional Adaptive Learning.
version: 3.5.0
source_brand: apple (awesome-design-md/design-md/apple/DESIGN.md)
colors:
  primary: "#0066cc"
  primary-focus: "#0071e3"
  primary-dark: "#004c99"
  primary-on-dark: "#2997ff"
  ink: "#1d1d1f"
  body: "#1d1d1f"
  text-secondary: "#424245"
  text-muted: "#59595e"
  canvas: "#ffffff"
  canvas-parchment: "#f5f5f7"
  surface-pearl: "#fafafc"
  surface-tile-dark: "#1d1d1f"
  surface-tile-dark-2: "#252527"
  hairline: "#e0e0e0"
  divider-soft: "#f0f0f0"
  chip-gray: "#d2d2d7"
  clinical-emerald: "#047857"
  clinical-emerald-subtle: "#ecfdf5"
  clinical-amber: "#9a4d00"
  clinical-amber-subtle: "#fffbeb"
  clinical-violet: "#6d28d9"
  clinical-violet-subtle: "#f3e8ff"
  clinical-crimson: "#c00000"
  clinical-crimson-subtle: "#fef2f2"
typography:
  hero-display:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif"
    fontSize: "clamp(2.4rem, 4.5vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: "-0.024em"
  display-lg:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif"
    fontSize: "clamp(1.85rem, 3.2vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.10
    letterSpacing: "-0.02em"
  tagline:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.22
  body:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.47
    letterSpacing: "-0.014em"
  caption:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.43
  fine-print:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.4
  mono-telemetry:
    fontFamily: "'SF Mono', 'SFMono-Regular', 'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace"
    fontSize: "12px"
    fontVariantNumeric: "tabular-nums"
rounded:
  none: "0px"
  sm: "8px"
  md: "11px"
  lg: "18px"
  pill: "9999px"
spacing:
  xxs: "4px"
  xs: "8px"
  sm: "12px"
  md: "17px"
  lg: "24px"
  xl: "32px"
  xxl: "48px"
  section: "72px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
    activeTransform: "scale(0.96)"
  button-secondary-pill:
    backgroundColor: "{colors.surface-pearl}"
    textColor: "{colors.primary}"
    border: "1px solid {colors.chip-gray}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
    activeTransform: "scale(0.96)"
  store-utility-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.lg}"
    padding: "24px"
  sub-nav-frosted:
    backgroundColor: "rgba(255, 255, 255, 0.82)"
    backdropFilter: "saturate(180%) blur(20px)"
    borderBottom: "1px solid rgba(0, 0, 0, 0.08)"
  footer:
    backgroundColor: "{colors.canvas-parchment}"
    textColor: "{colors.text-secondary}"
    borderTop: "1px solid {colors.hairline}"
    padding: "56px 0 40px"
---

# PK-Bayes: Apple Clinical Precision Design System

## 1. Design Philosophy (Apple Human Interface)
PK-Bayes adopts the official Apple web and Human Interface specification (`awesome-design-md/design-md/apple/DESIGN.md`) synchronized with the production clinical application (`app.pk-bayes.com`):

1. **UI Chrome Recedes so Clinical Data Speaks:** Zero decorative gradients on buttons or text, zero heavy box-shadows on cards, and zero thick left borders. Hierarchy emerges through alternating full-bleed canvases (`#ffffff` Pure White and `#f5f5f7` Apple Parchment) and crisp `1px solid #e0e0e0` hairlines.
2. **Single Interactive Action Blue (`#0066cc`):** All primary CTAs, interactive links, active segmented pills, and focus indicators share Apple Action Blue (`#0066cc`, WCAG AA > 5.1:1 on both White and Parchment), with `#0071e3` reserved for keyboard focus rings and `#2997ff` for links on dark telemetry consoles.
3. **Full-Pill Action Grammar (`9999px`) & Tactile Micro-Interaction:** Every primary CTA, secondary ghost pill, and drug switcher uses capsule geometry (`border-radius: 9999px`) and responds to press with `transform: scale(0.96)`.
4. **Apple Tight Display Typography & Tabular Telemetry:** Headlines use `SF Pro Display` / `Inter` at weight 600-700 with negative tracking (`-0.02em` to `-0.025em`). Body copy runs at an editorial `16px-17px` (`line-height: 1.47-1.55`) in Near-Black Ink (`#1d1d1f`). Monospace (`SF Mono` / `JetBrains Mono`) with `tabular-nums` is strictly reserved for pharmacokinetic parameters, concentrations, intervals, and code.

## 2. Multi-Drug Clinical Semantics (3 Production Drugs)
While `#0066cc` governs all UI interactions, clinical data visualizations encode the 3 narrow-therapeutic-index drugs and therapeutic zones with high-contrast WCAG AA semantic tokens:
- **Vancomycin IV (2-Compartment Renal Kinetics, 5 Models):** Action Blue `#0066cc` curve and Target Emerald `#047857` corridor (`AUC24/MIC 400 - 600 mg*h/L`). Institutional learning stratified across **5 GFR (VFG) ranges**.
- **Phenytoin Oral/IV (Michaelis-Menten + CYP2C9, 3 Models):** Clinical Amber `#9a4d00` saturation curve (`Vmax`, `Km = 4.0 mg/L` or `6.41 mg/L` neurocritical Li 2019; Grasela 1983 NONMEM), uremia-aware Winter-Tozer albumin correction (`10 - 20 mg/L`), and direct free phenytoin monitoring (`1 - 2 mg/L`). Institutional learning stratified across **6 allometric weight bands**.
- **Valproic Acid Oral/IV (1-Compartment Bateman + Saturable Binding, 2 Models):** Neuro Violet `#6d28d9` profile (`50 - 100 mg/L`), albumin covariate on apparent clearance `CL/F ~ (ALB/4.0)^-0.873` (Zhang 2024), pediatric age ramp (`1.8x -> 1.0x`), enzyme inducer scaling (`x1.5`), and mandatory comedication check with critical **Carbapenem safety alarm** (`#c00000`) that shields the hospital's learned prior. Institutional learning stratified across **6 allometric weight bands**.

## 3. Strict Guardrails
- Maintain 100% WCAG AA contrast (>= 4.5:1 for normal text, >= 3.0:1 for large display headlines) verified in Chromium via `node tools/auditar-contraste.mjs`.
- Maintain 100% translation parity across `es`, `en`, `zh`, and `ja` verified via `python3 tools/auditar-i18n.py`.
- Never use decorative text gradients (`background-clip: text`), `border-left: 4px` card stripes, or em/en dashes.
