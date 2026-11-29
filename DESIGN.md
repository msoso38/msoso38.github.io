---
name: Marceau B Home Server
description: A compact status board for server.marceaub.lat, built like a home lab field manual.
colors:
  concrete: "#e9ebe6"
  paper-raised: "#f3f4f0"
  ink: "#101619"
  steel: "#5b666b"
  steel-light: "#8fa0a6"
  rule: "#c7cdc7"
  rule-strong: "#a9b2ac"
  cobalt: "#2447d8"
  cobalt-dark: "#1a35a8"
  mint: "#17a67b"
  signal: "#ff5c35"
  alert-on-ink: "#ff7a88"
  status-secondary: "#c8d1d2"
  status-detail: "#d4dcdd"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4.25rem)"
    fontWeight: 650
    lineHeight: 0.95
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 4vw, 2.25rem)"
    fontWeight: 650
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.012em"
  body:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  body-small:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  small:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "Chivo Mono Variable, Chivo Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
  data:
    fontFamily: "Chivo Mono Variable, Chivo Mono, ui-monospace, monospace"
    fontSize: "0.7rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  default: "2px"
  dot: "50%"
spacing:
  row-pad: "14px 8px"
  row-pad-wide: "18px 10px"
  section-pad: "44px"
  section-pad-wide: "64px"
  gap: "16px"
  gap-wide: "24px"
components:
  button-primary:
    backgroundColor: "{colors.concrete}"
    textColor: "{colors.ink}"
    rounded: "{rounded.default}"
    padding: "0 15px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.concrete}"
  row-action:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.default}"
    padding: "0 12px"
    height: "44px"
  row-action-hover:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.cobalt}"
  status-board:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.concrete}"
    rounded: "{rounded.default}"
    padding: "24px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.steel}"
    padding: "0 10px"
    height: "44px"
  nav-link-hover:
    textColor: "{colors.ink}"
---

# Design System: Marceau B Home Server

## Overview

**Creative North Star: "The Home Lab Field Manual"**

A working status board for one named machine. The page reads like a page from a home lab field manual: cool concrete ground, one ink field for live state, hairline rows for the things the machine runs. The layout is ordinary and scannable. The identity comes from the material restraint, the type pairing, and the way machine data is set apart.

The system refuses the SaaS card grid, the dark neon console, and the marketing hero. It is not a portfolio skin over a status page. Every visible element answers one of three questions: is the host answering, what does this service do, and where does it open.

**Key Characteristics:**
- Concrete ground with one ink status field.
- Archivo for voice, Chivo Mono only for machine data.
- Service and project rows on hairlines, not cards.
- Mint, signal, and alert-on-ink only encode state.
- Flat surfaces. No shadows, gradients, glass, or pills.

## Colors

A cool technical neutral field, one cobalt action color, and three state colors that stay inside the status board.

### Primary
- **Cobalt Action** (#2447d8): Links, row action hover, focus rings, and the primary button hover. Used on concrete, never as a large fill.
- **Cobalt Deep** (#1a35a8): Link hover on concrete.

### Secondary
- **Signal Mint** (#17a67b): Online state dot and state text on the ink field.

### Tertiary
- **Signal Orange** (#ff5c35): Degraded state dot and state text on ink. Not used as text on concrete because contrast is 2.56:1.
- **Alert On Ink** (#ff7a88): Offline state dot and state text on ink. This is the light-surface translation of a red alert; the raw red is not used on ink.

### Neutral
- **Status Secondary** (#c8d1d2): Unavailable state text on ink and the combined summary line.
- **Status Detail** (#d4dcdd): Detail prose and direct links inside the status board.
- **Concrete** (#e9ebe6): Page ground. Cool, not cream.
- **Paper Raised** (#f3f4f0): Row action hover ground.
- **Ink** (#101619): Status board ground, body text.
- **Steel** (#5b666b): Secondary prose, endpoints, footer metadata.
- **Steel Light** (#8fa0a6): Status labels and meta text on ink.
- **Rule** (#c7cdc7): Row dividers and section boundaries.
- **Rule Strong** (#a9b2ac): List top borders and row action borders.

### Named Rules
**The One Field Rule.** The ink status board is the only large saturated field. Do not add a second dark block. The rest of the page is concrete and hairlines.

**The State Is Not Decoration Rule.** Mint, signal orange, and alert-on-ink only encode a check state. Never use them as general brand accents, link colors, or decorative marks.

**The Contrast Translation Rule.** A state color is translated for its surface. Offline on ink uses #ff7a88. A raw alert red does not meet contrast on ink and is not used there.

## Typography

**Display Font:** Archivo Variable (with Archivo, system-ui, sans-serif)
**Body Font:** Archivo Variable (with Archivo, system-ui, sans-serif)
**Label/Mono Font:** Chivo Mono Variable (with Chivo Mono, ui-monospace, monospace)

**Character:** Archivo gives the page a compact technical grotesque voice without the startup-page softness of Inter or DM Sans. Chivo Mono is reserved for addresses, ports, timestamps, and state values, so the machine data reads as data rather than decoration.

### Hierarchy
- **Display** (650, clamp 2.5rem to 4.25rem, 0.95 line-height, -0.038em): The hostname in the hero. Two lines, broken at the dot.
- **Headline** (650, clamp 1.75rem to 2.25rem, 1.05 line-height, -0.03em): Section headings.
- **Title** (600, 1.15rem, 1.25 line-height): Service and project names.
- **Body** (400, 1.0625rem, 1.55 line-height): Prose. Measure stays between 44ch and 54ch.
- **Body Small** (400, 0.95rem, 1.5 line-height): Section descriptions and hero support.
- **Small** (400, 0.85rem, 1.45 line-height): Secondary row text, status detail, and actions.
- **Label** (400, 0.75rem, 1.4 line-height): Ports, endpoints, navigation, and footer metadata.
- **Data** (400 to 500, 0.7rem, 1.4 line-height): Status meta, timestamps, and response times.

### Named Rules
**The Data-Only Mono Rule.** Chivo Mono appears only on values a machine produces or consumes: hostnames, ports, timestamps, response times, and state values. It is not a costume for headings, buttons, or general labels.

## Layout

The shell is 1180px wide with 20px gutters on mobile and 32px above 720px. The sticky header is 64px tall. The page is mobile-first: one column below 900px, then a 5/7 split for the hero and section headers. The 5/7 split mirrors the hostname and status panel relationship and repeats at each section head.

Sections use 44px vertical padding on mobile and 64px above 900px. Headings sit 24px to 28px above their content, never below. Rows are full width, separated by 1px rules. There is no card grid.

The hero is deliberately asymmetric. The hostname takes the narrow column. The ink status board takes the wide column. On mobile the status board follows the hostname and facts, so the first screen still answers whether the machine is up. The hero fact row carries services, projects, and the canonical domain.

## Elevation & Depth

The system is flat. There are no box shadows. Depth comes from one ink field against a concrete ground, 1px rules, and spacing. Row hover uses a 4.5% cobalt tint, not a shadow. The authored load motion is the status board settling in once: 500ms, exponential ease-out, 10px rise. State dots and state words transition color over 200ms when a check resolves. Both are skipped under `prefers-reduced-motion`.

### Named Rules
**The Flat Ground Rule.** No shadows, no gradients, no glass, no blurred surfaces. A new layer is expressed with an ink or paper fill and a rule.

## Shapes

Rectangles with a 2px radius for panels, buttons, and action controls. 1px rules define rows and sections. State dots are 8px circles. There are no pills, no large radii, no clipped corners, and no side stripes.

## Components

### Buttons
- **Shape:** 2px radius, 44px minimum height.
- **Primary:** Concrete fill, ink text, 15px horizontal padding. Sits on the ink status board.
- **Hover / Focus:** Primary hover turns cobalt with concrete text. Focus is a 2px cobalt outline with 3px offset. Inside the ink status board, the focus outline switches to concrete so it stays visible against ink.
- **Row action:** Transparent fill, 1px rule-strong border, ink text, 12px horizontal padding. Hover turns the border and text cobalt with a paper-raised fill.

### Status Board
- **Shape:** 2px radius, 24px padding, ink fill.
- **Cells:** Two columns above 720px with a full 1px divider. Stacked below 720px with a top divider.
- **State:** Each cell carries a dot, a mono label, a state word, a detail line, a meta line, and a direct link. State color never appears without the state word.
- **Summary:** A live region under the cells reports the combined result and rewrites only when the sentence changes. The primary refresh button sits at the end of the board.

### Service Rows
- **Shape:** Three columns above 760px: name and role, subdomain, action. Below 760px the subdomain moves above the name, with the action held to the right.
- **Background:** Concrete at rest, 4.5% cobalt tint on hover.
- **Border:** 1px rule between rows, rule-strong on the list top.
- **Subdomain:** Chivo Mono, full hostname, wraps rather than truncating.

### Project Rows
- **Shape:** Name, kind, and a GitHub action. Same hairline grammar as service rows.
- **Action:** Cobalt text with an authored external-link icon.

### Navigation
- **Style:** Sticky 64px concrete bar with a 1px rule. Logo, wordmark, and host label on the left. Section anchors and a UTC clock on the right.
- **Responsive:** Host label and clock appear above 1100px. Wordmark hides below 360px. Every link has a 44px minimum target.

### Footer
- **Style:** Concrete ground, 1px section rule, mono metadata. Brand, domain and host, licence and source, and a no-analytics note.

## Do's and Don'ts

### Do:
- **Do** keep the ink status board as the only saturated field on the page.
- **Do** use Chivo Mono only for machine data: ports, endpoints, timestamps, response times, and state values.
- **Do** pair every state color with a state word and a dot.
- **Do** keep rows on 1px rules with a 4.5% cobalt hover tint.
- **Do** keep every action at 44px minimum height with a visible focus ring.
- **Do** switch focus rings to concrete inside the ink status board.
- **Do** preserve honest states: `Unavailable` is not `Offline`, and an opaque response is not `Online`.

### Don't:
- **Don't** add cards, shadows, gradients, glass, or rounded pills.
- **Don't** use mint, signal orange, or alert-on-ink as general accents.
- **Don't** use signal orange as text on concrete. It fails AA contrast.
- **Don't** add eyebrow labels, all-caps section labels, or 01/02/03 markers.
- **Don't** add a second dark panel or a dark page theme.
- **Don't** add stock gallery images, analytics, or third-party runtime scripts.
