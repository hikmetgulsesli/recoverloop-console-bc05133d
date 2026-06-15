---
name: RecoverLoop Console
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#464555'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#7e3000'
  on-tertiary: '#ffffff'
  tertiary-container: '#a44100'
  on-tertiary-container: '#ffd2be'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#ffdbcc'
  tertiary-fixed-dim: '#ffb695'
  on-tertiary-fixed: '#351000'
  on-tertiary-fixed-variant: '#7b2f00'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  code:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  container-margin: 24px
  gutter: 16px
---

## Brand & Style
The design system is engineered for high-stakes operational environments where data density and cognitive clarity are paramount. The brand personality is **Precise, Reliable, and Stoic**. It targets system administrators and DevOps engineers who require a "heads-up display" experience that remains calm under pressure.

The visual style is **Corporate Modern with a Technical Edge**, leaning into a "Dense but Calm" philosophy. It utilizes a structured, systematic approach to white space, ensuring that while information density is high, the visual noise is minimized through a disciplined neutral palette and a focus on functional utility over decorative flair.

## Colors
The palette is rooted in a sophisticated range of Slates and Grays to provide a neutral foundation that recedes, allowing data to take center stage. 

- **Primary Action:** Indigo (#4F46E5) is reserved strictly for primary calls to action and active states.
- **Surface & Backgrounds:** We use a tiered neutral system. The base background is Slate-50 (#F8FAFC), with containers using White (#FFFFFF) to create subtle separation.
- **Semantic Accents:** Status is communicated through purposeful high-chroma accents:
    - **Emerald:** System health and successful operations.
    - **Amber:** Pending states and non-critical warnings.
    - **Rose:** Critical failures and immediate blockers.
    - **Slate:** Neutral/Disabled or secondary metadata.

## Typography
The typography system utilizes **Inter** for its exceptional legibility at small sizes and its neutral, systematic character. 

For technical data, logs, and ID strings, **JetBrains Mono** is introduced to provide clear character differentiation (e.g., distinguishing '0' from 'O'). 

Information hierarchy is established through weight rather than dramatic size shifts. Labels use uppercase styling with increased tracking to differentiate them from interactive body text. High-density views should default to `body-sm` (13px) to maximize the "at-a-glance" capacity of the console.

## Layout & Spacing
This design system employs a **Fluid Grid** model with strict 4px increments. The layout is optimized for 1440px+ displays but gracefully collapses into a single-column view for mobile monitoring.

- **Main Layout:** A persistent left-hand navigation rail (fixed at 240px) with a fluid content area.
- **Density:** We utilize "Compact Spacing" for data tables and "Standard Spacing" for configuration forms.
- **Breakpoints:** 
    - Desktop: 1280px+ (12 columns, 24px margins)
    - Tablet: 768px - 1279px (8 columns, 16px margins)
    - Mobile: <767px (4 columns, 12px margins)

## Elevation & Depth
Depth is conveyed through **Low-contrast Outlines** and **Tonal Layers** rather than heavy shadows. This maintains the "flat" professional feel of a developer tool.

- **Surface Level 0:** The main application background (Slate-50).
- **Surface Level 1:** Primary content cards and sidebars (White), using a 1px border of Slate-200.
- **Surface Level 2:** Overlays, popovers, and dropdowns. These use a subtle 4px blur shadow with 5% opacity to separate from Level 1.
- **Interactive State:** Hovering over a list item or card should transition the background to Slate-100, signaling interactivity without changing the elevation.

## Shapes
To maintain a professional and technical aesthetic, the design system uses a strict **Soft (4-6px)** corner radius. 

- `rounded-sm`: 2px (Checkboxes, small tags)
- `rounded-md`: 4px (Buttons, Input fields, Chips)
- `rounded-lg`: 6px (Cards, Modals, Main containers)

Avoid pill-shaped elements (except for specific status dots) to ensure the UI feels structural and rigid rather than consumer-oriented.

## Components
- **Buttons:** Solid Indigo for primary actions. Ghost buttons (Slate-600 text, no background) for secondary actions. Borders should be 1px and match the text color at 20% opacity.
- **Data Tables:** High-density rows (32px height). Header cells use `label-md` typography with a Slate-100 background. Use Zebra striping (Slate-50) only for tables exceeding 10 rows.
- **Status Chips:** Subtle backgrounds (10% opacity of the semantic color) with high-contrast text. Example: An "Error" chip has a Rose-50 background and Rose-700 text.
- **Input Fields:** 1px Slate-300 borders. On focus, the border transitions to Indigo-500 with a subtle 2px Indigo glow (ring).
- **Cards:** White background, 1px Slate-200 border, no shadow unless they are draggable or floating.
- **Progress Bars:** Thin (4px) tracks in Slate-200, with the filled portion using the semantic status color (e.g., Emerald for a completed recovery loop).