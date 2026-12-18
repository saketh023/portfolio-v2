---
name: "Monolith"
description: "A high-contrast, monochromatic editorial design system for a software developer portfolio, built on semantic light and dark tokens."
---

## Overview

Monolith is an editorial, minimalist design system crafted for Saketh Vadlamudi's personal software engineering portfolio, aimed at technical recruiters and engineering leaders and presenting full-stack development, distributed systems and applied AI. It pairs stark monochromatic contrast with generous negative space, strict typographic hierarchy, structured 12-column grid alignment, and subtle influences from Swiss editorial design, engineering blueprints, and motorsport telemetry. Every surface, border, and text role is governed by semantic light and dark tokens so the entire experience transitions seamlessly between crisp daylight clarity and low-glare dark mode without losing hierarchy or readability.

## Design Authority

This document defines the Monolith design system for Portfolio V2. The approved Google Stitch screens are the visual and structural reference. Follow the project-level instructions in `AGENTS.md`.

- Preserve the approved editorial layouts, SV monogram, architecture illustrations, experience timeline and flagship project compositions.
- Preserve the monochromatic aesthetic, deliberate whitespace, typography, and restrained red accents. Do not introduce gratuitous gradients, glassmorphism, glowing shadows, decorative badges or animations.
- Use the exported HTML as a reference, not as production code to copy verbatim. Reconcile shared patterns into reusable components.
- If an approved screen and this document differ, preserve the screen's visual intent and report the discrepancy. Accessibility, content integrity and explicit owner instructions remain requirements.
- Use UNSLOP UI as a visual guardrail during development and No Slop UI for final review, not as mandates to redesign the approved screens.
- Content comes from `context/PROFILE.md` and `context/PROJECTS.md`; replace fictional Stitch content and placeholders with verified information.

## Colors

The palette is predominantly monochrome (`chroma = 0`) designed for high contrast across both light and dark themes; verify actual foreground/background combinations against WCAG 2.2 AA, punctuated by a restrained motorsport-inspired red accent (`accent`) used sparingly for active navigation indicators, links, technical illustrations, telemetry markers, and small brand details.

- **Light Mode:** Grounded on an off-white gallery canvas (`surface: #F9F9F9`) with pure white elevated cards (`surface-container-lowest: #FFFFFF`), deep charcoal ink (`on-surface: #111111`), solid black primary actions (`primary: #000000`), and motorsport crimson (`accent: #C81E1E`).
- **Dark Mode:** Grounded on deep neutral charcoal (`surface: #131313`) rather than pure black to prevent text halation, paired with stepped dark containers (`#1D1D1D`, `#282828`), crisp white ink (`on-surface: #FFFFFF`), and high-legibility red (`accent: #EF4444`).
- **Semantic Status:** Minimalist status indicators for availability ("Open to full-time software engineering opportunities") use subtle high-contrast neutral or restrained accent markers without visual noise.

```yaml
colors:
  light:
    primary: "#000000"
    on-primary: "#E2E2E2"
    primary-container: "#3B3B3B"
    on-primary-container: "#FFFFFF"
    secondary: "#363636"
    on-secondary: "#FFFFFF"
    secondary-container: "#6D6D6D"
    on-secondary-container: "#FFFFFF"
    tertiary: "#363636"
    on-tertiary: "#F5F5F5"
    error: "#740006"
    on-error: "#FFFFFF"
    background: "#F9F9F9"
    on-background: "#1B1B1B"
    surface: "#F9F9F9"
    surface-dim: "#C6C6C6"
    surface-bright: "#F9F9F9"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F3F3"
    surface-container: "#E8E8E8"
    surface-container-high: "#DDDDDD"
    surface-container-highest: "#D1D1D1"
    on-surface: "#111111"
    surface-variant: "#E2E2E2"
    on-surface-variant: "#363636"
    outline: "#525252"
    outline-variant: "#6D6D6D"
    inverse-surface: "#303030"
    inverse-on-surface: "#F1F1F1"
    inverse-primary: "#C6C6C6"
    accent: "#C81E1E"
    on-accent: "#FFFFFF"
  dark:
    primary: "#FFFFFF"
    on-primary: "#1B1B1B"
    primary-container: "#D4D4D4"
    on-primary-container: "#000000"
    secondary: "#DCDCDC"
    on-secondary: "#1B1B1B"
    secondary-container: "#919191"
    on-secondary-container: "#000000"
    tertiary: "#E2E2E2"
    on-tertiary: "#1B1B1B"
    error: "#FFD2CC"
    on-error: "#540003"
    background: "#131313"
    on-background: "#E2E2E2"
    surface: "#131313"
    surface-dim: "#131313"
    surface-bright: "#444444"
    surface-container-lowest: "#070707"
    surface-container-low: "#1D1D1D"
    surface-container: "#282828"
    surface-container-high: "#323232"
    surface-container-highest: "#3E3E3E"
    on-surface: "#FFFFFF"
    surface-variant: "#474747"
    on-surface-variant: "#DCDCDC"
    outline: "#B2B2B2"
    outline-variant: "#909090"
    inverse-surface: "#E2E2E2"
    inverse-on-surface: "#2A2A2A"
    inverse-primary: "#484848"
    accent: "#EF4444"
    on-accent: "#131313"
```

### Token Implementation

- Centralize semantic colors as CSS custom properties for light and dark themes; map Tailwind utilities to those tokens. Do not scatter hard-coded palette values across components.
- Apply the theme at the document root. Support the system preference until the visitor explicitly chooses light or dark mode; persist that choice and apply it before first paint to avoid a flash.
- Use accent sparingly for meaningful actions, active navigation and technical details. Do not rely on color alone to convey selection, errors or availability.
- Check normal text for at least 4.5:1 contrast, large text for at least 3:1, and required component boundaries and focus indicators for at least 3:1 against adjacent colors. Decorative hairlines may be subtler.
- Test red text on each surface where it appears. If an accent combination fails, use compliant foreground text with red as a decorative or supporting marker instead of changing the brand palette globally.

## Typography

A three-role typographic hierarchy balances architectural authority with effortless scanning for recruiters:

- **Display & Headlines (`Mona Sans`):** Tight tracking and strong weight contrast establish immediate page hierarchy and section anchors.
- **Body (`Commissioner`):** High x-height and open counters keep long-form project case studies, role descriptions, and form copy crisp at 14px–18px.
- **Technical Metadata (`Red Hat Mono`):** Used exclusively for dates, tenure spans, stack tags, metrics, and contact coordinates (`tabular-nums` enabled).

```yaml
typography:
  display-lg:
    fontFamily: "Mona Sans"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Mona Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  display-md:
    fontFamily: "Mona Sans"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 46px
    letterSpacing: -1.0px
  display-md-mobile:
    fontFamily: "Mona Sans"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Mona Sans"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Mona Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Mona Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Mona Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Commissioner"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Commissioner"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Commissioner"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

### Typography Implementation

- Use the three specified font families consistently, with suitable system fallbacks. Prefer optimized, locally hosted WOFF2 assets when licensing and availability permit.
- Treat the scale as semantic roles rather than a requirement to force every heading into the same size. Preserve the approved screen hierarchy.
- Reserve the smallest labels and monospace sizes for secondary metadata, not essential instructions or long-form reading.
- Keep body text readable on mobile, allow wrapping and text zoom, and avoid clipping or fixed-height text containers.

## Layout & Spacing

The portfolio uses a **Centered 12-column grid** (default `max-w-5xl` / `1024px` maximum content width; preserve intentionally wider compositions if shown in the approved screens) on desktop with generous outer margins and a single-column stacked flow on mobile. A strict `8px` base grid (`4px` half-step for micro-alignments) governs all internal component padding and section rhythm. Whitespace is treated as a primary structural tool: sections are separated by `48px`–`64px` vertical breathing room rather than heavy horizontal dividers.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 32px
  page-margin-mobile: 16px
  section-lg: 64px
```

### Responsive Layout

- Desktop: preserve the approved grid, alignment, whitespace and flagship compositions.
- Tablet: reduce gutters and collapse multi-column sections where space becomes constrained.
- Mobile: use a single-column reading flow with 16–24px horizontal padding, readable type and naturally sized content.
- Let breakpoints follow the content; avoid device-specific layouts or duplicating page markup.
- Keep meaningful architecture illustrations readable on smaller screens; allow an accessible zoom or detail view when necessary.
- Ensure navigation, filters, dialog content and timeline remain usable without horizontal page scrolling.

## Elevation & Depth

Monolith rejects decorative drop shadows and glassmorphic blur in favor of **tonal layering** and **crisp hairline borders**.

- Light mode: use `surface` (#F9F9F9) as the canvas, `surface-container-lowest` (#FFFFFF) for white raised cards, and `surface-container-low` (#F3F3F3) or other container tones for alternate or nested areas.
- Dark mode: use `surface` (#131313) as the canvas, `surface-container-low` (#1D1D1D) for raised cards, and `surface-container` (#282828) for nested or emphasized surfaces. Reserve `surface-container-lowest` (#070707) for recessed areas when the design calls for them.
- Use 1px borders derived from semantic outline tokens. Subtle decorative borders may use reduced opacity, but interactive boundaries and focus indicators must remain distinguishable.
- The sticky navigation uses an opaque, theme-appropriate surface and a thin bottom border.

## Shapes

The shape language is architectural and restrained: sharp-to-subtle corners (typically `0px`–`8px`) keep cards, inputs, and buttons feeling engineered rather than playful, with `12px` reserved for larger surfaces where the approved design calls for it, while `full` pill radii are reserved strictly for compact status indicators and skill tags.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are immediate, crisp and understated. Ordinary hover and focus transitions use color, background-color, border-color and opacity. Avoid looping animations, bouncing, gratuitous layout motion and distracting scroll effects.

The circular theme reveal is an intentional signature interaction and is exempt from the restriction on decorative animations.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  theme-switch:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-in-out
  theme-reveal:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

### Circular Light/Dark Theme Reveal

- Trigger the reveal from the theme toggle's center. Expand the circle sufficiently to cover the farthest viewport corner.
- Use the View Transition API when supported. Configure snapshot layering and clipping so the selected theme is revealed cleanly without unwanted full-page crossfades or duplicate transitions.
- Keep the theme toggle and its accessible label in sync with the active theme. A restrained icon transition is acceptable.
- If the API is unsupported or a transition cannot run, change the theme immediately or use the 150ms fallback.
- Respect `prefers-reduced-motion`: skip the circular reveal and nonessential animations. Theme switching must remain fully functional.
- Preserve the theme across navigation and reloads without an initial flash or layout shift.

## Voice & Content Strategy

Copy is concise, technical, and outcome-oriented—written for busy engineering managers and technical recruiters who scan for scope, impact, and craft.

- **Tone of voice:** Direct, factual, and confident without hype. Lead with concrete engineering outcomes (latency, throughput, reliability, team scale) rather than adjectives when those outcomes are verified. If no metric is available, describe the contribution accurately.
- **Capitalisation:** Sentence case for headings, navigation links, and button labels; uppercase monospace only for compact metadata tags if needed.
- **Action labels:** Specific verb phrases (`View Case Study`, `Copy Email`, `Download Resume`, `Send Inquiry`)—never generic `Submit` or `Click Here`.
- **Numbers & dates:** Years, tenure ranges, verified metrics and timestamps use `tabular-nums` in `Red Hat Mono`.

- **Content integrity:** Never invent credentials, roles, tenure, metrics, project features, links or GitHub statistics. Do not present employer work as personal projects or disclose confidential employer details. Remove fictional Stitch copy and placeholder links before release.
- **Availability:** Only display a current availability status when confirmed by the portfolio owner.

## Components & Screen References

The approved Google Stitch exports are the primary screen references. Paths are relative to the repository root.

| Page | Reference |
| --- | --- |
| Home | `design-reference/portfolio_home_hero/code.html` |
| Experience | `design-reference/portfolio_experience_timeline/code.html` |
| Projects | `design-reference/portfolio_projects_showcase/code.html` |
| Contact | `design-reference/portfolio_contact/code.html` |

Use corresponding screenshots if they have been supplied. If not, render the exported HTML and use the result for visual comparison. Preserve the original reference files.

Extract reusable components from the approved screens rather than assuming separate component sticker sheets exist.

### Shared Components

- **Site shell:** SV monogram, navigation, active route indicators, responsive menu, footer, content container and page metadata.
- **Buttons and links:** Primary, secondary, text and icon-only actions with meaningful labels and consistent hover, active, disabled and focus states.
- **Cards and project entries:** Use the approved flagship and secondary project layouts. Preserve real screenshots and accurate architecture illustrations, not generic decorative artwork.
- **Tags and filters:** Compact technology labels and selectable project categories. Clearly distinguish static tags from buttons. Avoid wrapping all content in unnecessary chips.
- **Experience timeline:** Preserve editorial dates, roles, organization names, descriptions and verified achievements. On mobile, maintain chronology in a stacked reading order.
- **Contact:** Clear link, copy-email and resume actions. If a contact form is included, use real submission and honest success/error feedback; otherwise prefer direct contact links.
- **Theme toggle:** Accessible light/dark control with the circular reveal described above.
- **Command palette:** A keyboard-accessible search/navigation dialog with Ctrl+K and Cmd+K, Escape to close, keyboard selection, visible focus and focus restoration.

### Accessibility & Verification

- Use semantic HTML, meaningful headings, landmarks, accessible names, alt text and a skip-to-content link.
- Provide visible keyboard focus and logical tab order. Target approximately 44px touch areas for important interactive controls where practical.
- Ensure dialogs manage focus correctly, project filtering exposes the selected state and status feedback is available to assistive technology.
- Test both themes on mobile, tablet and desktop; check contrast, text zoom, overflow, keyboard navigation, and reduced-motion behavior.
- Compare rendered pages against the corresponding Stitch references at comparable viewport sizes. Verify the preservation of the layout, visual hierarchy, typography, colors and intentional creative details.
- Check for broken links, missing assets, unverified copy, console errors and visual regressions before release. Record any design deviations and explain why they were necessary.

## Implementation Guidelines

- Keep the design token definitions centralized and separate content from presentation.
- Prefer static HTML generation, native platform capabilities and small isolated interactive components; use React only when it provides a clear benefit.
- Compile CSS locally; do not depend on the Tailwind CDN or Stitch's inline styles as the production styling strategy.
- Replace embedded Base64 and temporary image URLs with optimized local assets where appropriate. Preserve aspect ratios and avoid cumulative layout shift.
- Keep the approved visual design independent of the chosen framework and defer unnecessary dependencies or backend services.
