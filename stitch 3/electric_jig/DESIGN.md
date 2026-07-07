---
name: Electric Jig
colors:
  surface: '#1c0d23'
  surface-dim: '#1c0d23'
  surface-bright: '#44334b'
  surface-container-lowest: '#17081d'
  surface-container-low: '#25162b'
  surface-container: '#291a30'
  surface-container-high: '#34243b'
  surface-container-highest: '#3f2f46'
  on-surface: '#f3daf9'
  on-surface-variant: '#d1c2d2'
  inverse-surface: '#f3daf9'
  inverse-on-surface: '#3b2a41'
  outline: '#9a8c9c'
  outline-variant: '#4e4350'
  surface-tint: '#e9b3ff'
  primary: '#e9b3ff'
  on-primary: '#510074'
  primary-container: '#792e9e'
  on-primary-container: '#e9b2ff'
  inverse-primary: '#863cab'
  secondary: '#ffb77d'
  on-secondary: '#4d2600'
  secondary-container: '#fd8b00'
  on-secondary-container: '#603100'
  tertiary: '#3cd7ff'
  on-tertiary: '#003642'
  tertiary-container: '#005a6e'
  on-tertiary-container: '#35d6ff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#f7d9ff'
  primary-fixed-dim: '#e9b3ff'
  on-primary-fixed: '#310048'
  on-primary-fixed-variant: '#6c1f91'
  secondary-fixed: '#ffdcc3'
  secondary-fixed-dim: '#ffb77d'
  on-secondary-fixed: '#2f1500'
  on-secondary-fixed-variant: '#6e3900'
  tertiary-fixed: '#b4ebff'
  tertiary-fixed-dim: '#3cd7ff'
  on-tertiary-fixed: '#001f27'
  on-tertiary-fixed-variant: '#004e5f'
  background: '#1c0d23'
  on-background: '#f3daf9'
  surface-variant: '#3f2f46'
  electric-purple: '#792E9E'
  deep-void: '#4A0072'
  sunset-orange: '#FF8C00'
  neon-blue: '#00D4FF'
  success-green: '#28A745'
typography:
  display-snap:
    fontFamily: Anybody
    fontSize: 48px
    fontWeight: '900'
    lineHeight: 44px
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Anybody
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Anybody
    fontSize: 28px
    fontWeight: '800'
    lineHeight: 32px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
  button-text:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  container-margin: 20px
  gutter: 12px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

This design system is built for a high-energy, mobile-first brand extension that prioritizes "share-worthy" micro-moments. The personality is vibrant, playful, and addictive, designed to capture the attention of social media users on platforms like TikTok and Instagram Stories. 

The aesthetic combines **Glassmorphism** with **High-Contrast Bold** elements. It utilizes semi-transparent overlays and vibrant background blurs to create depth, while maintaining crisp, aggressive typography and high-saturation color pops to ensure the "dopamine hit" of a completed puzzle is visually explosive. The interface should feel like a premium, snackable game—fast-loading, tactile, and visually rewarding.

## Colors

The palette is rooted in a deep, nocturnal base to make the "electric" accents vibrate. The primary color is a vivid **Electric Purple**, used for interactive states and brand presence. **Sunset Orange** and **Neon Blue** serve as high-energy tertiary accents, representing the "heat" of gameplay and the "cool" of the UI utility.

We utilize a dark color mode to maximize the luminance of the puzzle pieces. Gradients are encouraged, specifically transitioning from `deep-void` to `electric-purple`. The `success-green` is reserved exclusively for the "snap" moment when a piece is correctly placed, providing a clear, positive feedback loop.

## Typography

The typography strategy is built for impact and readability in motion. **Anybody** is used for headlines; its variable weight and aggressive stance make it perfect for social sharing. **Be Vietnam Pro** provides a friendly, approachable tone for body copy, ensuring clarity during navigation. **Space Grotesk** adds a technical, "game-engine" feel to labels and buttons.

Headlines should use tight tracking (letter-spacing) to feel dense and modern. For "The Snap" (the completion moment), use the `display-snap` style with an animated scale-up effect to maximize the emotional impact.

## Layout & Spacing

The system follows a **Fixed-Fluid Hybrid** model. On mobile, content is constrained to a 20px safe margin, while the puzzle canvas itself remains fluid to maximize screen real estate. 

A 4px baseline grid ensures tight, vertical rhythm. Spacing should feel "snug" to keep the focus on the central puzzle activity. For the Web-Lite experience, avoid long-scroll layouts; prioritize a "single-screen" dashboard where every tool is within thumb's reach (bottom-heavy navigation).

## Elevation & Depth

Hierarchy is established through **Glassmorphism** and **Tonal Layers**. 

1.  **Background:** The lowest layer is a deep, dark gradient (`deep-void` to `neutral`).
2.  **Surface-Container:** UI panels use a semi-transparent blur (Backdrop Filter: 12px) with a subtle 1px inner border in a lighter purple to define the edge without heavy shadows.
3.  **Active Elements:** Puzzle pieces and primary buttons use high-glow ambient shadows. Use a shadow color that matches the element’s hue (e.g., a purple glow for purple buttons) with 0.4 opacity to create a "light-emitting" effect.

## Shapes

The shape language is consistently **Rounded**. 

Standard containers and cards use a 0.5rem (8px) radius. To emphasize the "snackable" and "playful" nature, primary action buttons and "floating" chips use a **Pill-shaped** (32px+) radius. Puzzle pieces should have softened, organic corners to look tactile and "squishy" rather than sharp or mechanical.

## Components

### Buttons
- **Primary Action:** Pill-shaped, `sunset-orange` to `electric-purple` gradient background. On hover/active, increase the outer glow.
- **Secondary Action:** Ghost style with a 1px `neon-blue` border and blurred background.

### Cards & Puzzle Containers
- Use a "Frosted Glass" effect. The background should be 20% opacity of the surface color with a heavy background blur.
- Borders should be 1px, using a 40% opacity white to catch the light.

### The "Snap" Feedback
- When a piece is correctly placed, trigger a haptic-like visual: a 0.2s pulse of `success-green` around the piece and a brief "radiant" particles effect using `neon-blue`.

### Progress & Stats
- Use thin, high-contrast progress bars. The track should be `deep-void` and the fill should be a `neon-blue` to `electric-purple` gradient.

### Input Fields
- Underlined or minimally boxed with `Space Grotesk` labels sitting just above the input area. Focus state triggers a bottom-border glow in `neon-blue`.