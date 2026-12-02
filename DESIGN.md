---
name: Paarangat Jain — Portfolio
description: A tactile, scroll-driven portfolio for a Melbourne full-stack and assistive-tech developer.
colors:
  background: "#ffffff"
  surface: "#ffffff"
  surface-raised: "#ffffff"
  ink: "#09090b"
  body-ink: "#18181b"
  muted: "#3f3f46"
  signal-blue: "#1d4ed8"
  signal-blue-strong: "#173fb0"
  primary-ink: "#ffffff"
  dark-background: "#090909"
  dark-nav: "rgba(9, 9, 9, 0.82)"
  dark-nav-border: "#1c1c1c"
  dark-surface: "#121212"
  dark-surface-raised: "#191919"
  dark-surface-hover: "#222222"
  dark-ink: "#f2f2f2"
  dark-body-ink: "#e2e2e2"
  dark-muted: "#c8c8c8"
  dark-accent: "#2558d4"
  dark-accent-hover: "#2f66eb"
  dark-link: "#79a6f6"
  dark-link-hover: "#9cbdf9"
  dark-line: "#1f1f1f"
  dark-line-strong: "#2a2a2a"
  dark-line-hover: "#383838"
  dark-edge-light: "inset 0 1px 0 rgba(255, 255, 255, 0.05)"
  line: "rgba(10, 10, 10, 0.14)"
typography:
  display:
    fontFamily: "'Geist', system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 4.4vw, 4.5rem)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "'Geist', system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 2.8vw, 3rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "'Geist', system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.5vw, 1.5rem)"
    fontWeight: 500
    lineHeight: 1.24
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'Geist', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 450
    lineHeight: 1.62
  mono:
    fontFamily: "'Geist Mono', ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "0px"
  md: "0px"
  lg: "0px"
  btn: "0px"
  pill: "9999px"
---

# Design System: Paarangat Jain — Portfolio

## Overview

**Creative North Star: "The Field Report"**

The site reads as a technical dossier rather than a marketing page: numbered capability lists, monospace status labels in caps, terminal-style section markers (`>`, `□`, `◇`), and a rail of evidence — problem, architecture, outcome — behind every project. Nothing here is decorative for its own sake; every mark either orients the reader (an eyebrow, a kicker, a timestamp) or points at proof (a source link, a live link, a résumé).

The aesthetic is technical and restrained: precise, evidence-led, quietly confident. It is deliberately not a soft rounded-corner SaaS template, not a glossy gradient landing page, and not an illustration-heavy personal-brand site. Corners never soften, shadows never stack into decorative depth, and colour is spent sparingly — signal blue carries interaction, coral carries alert-grade emphasis, and everything else stays ink-on-paper.

The system is built once in light and dark, sharing every structural token (spacing, type scale, radius, layout) and diverging only in the colour role assignments needed to keep contrast and hierarchy intact on each canvas. Dark-mode primary text is pure white (`#ffffff`); secondary text remains muted so the hierarchy stays legible without dulling headings or body copy.

**Key Characteristics:**
- Zero border-radius anywhere in the system — every corner is square, without exception.
- Monospace (IBM Plex Mono) reserved for metadata: eyebrows, kickers, tags, timestamps, periods — always uppercase, always tracked wide.
- One ambient shadow token does all elevation work; there is no multi-level shadow scale.
- Two accent colours with distinct jobs: signal blue for interaction and structure, flare coral for alert-grade emphasis and status.
- A visible accent rail (2px border) marks "this is evidence" — hero facts, project detail blocks, alternating project cards. Its colour is `--accent-bar-color`: coral in light mode, signal blue in dark mode, where lifted coral turns salmon beside the cobalt button and portrait ring.

## Colors

A near-monochrome ink-on-paper base with two working accents, each colour assigned a specific job rather than a generic brand role.

### Primary
- **Signal Blue** (`#315ed6`): the system's one interactive colour — primary buttons, links, the contact panel, the experience-timeline rail and marker, emphasised words inside headings (`em`). If it's clickable or marks "you are here," it's this blue.

**The Two-Blue Rule.** Signal blue has two roles: `--primary` for fills and graphics (button backgrounds, markers, rails, the portrait ring, selection) and `--primary-strong` for blue text (links, hover labels, stack titles, organisations, code keywords). In light mode both are `#315ed6`. In dark mode they split, because lightening the cobalt enough to read as text on black drains it into periwinkle: the fill is the brand hue lifted to a bright cobalt `#3667ed` so it holds its own on black (white labels 4.9:1, thin rails and markers near 4:1 against the canvas) while thin rails and markers keep 3:1 against the canvas, and the text blue is `#5397fc`, lifted only as far as AA needs and turned slightly toward azure to keep its chroma (6.1:1 on cards). Never set blue text with `--primary`.

### Secondary
- **Flare Coral** (`#ed6a4b`) and its text-safe deepening **Flare Coral Strong** (`#d13813`): an alert/status accent, never used for primary actions. Plain coral appears only in graphics-scale contexts (the hero status dot) where its lighter, warmer value doesn't carry a text-contrast obligation; Flare Coral Strong is the version used for small text and focus rings, because it clears 4.5:1 on both the canvas and white surfaces. **The Two-Coral Rule.** Never use plain `--accent` for text or a focus ring — use `--accent-strong` there; plain `--accent` is reserved for shapes large enough to not need the extra contrast margin.

### Neutral
- **Ink** (`#182238`): primary text and the portrait plinth (`--frame`).
- **Muted** (`#182238` in light mode): secondary text uses the same ink colour as primary copy, with hierarchy carried by size, weight and spacing rather than grey. Dark mode retains a softer secondary value for legibility against the near-black canvas.
- **Background** (`#fafbfe`): the page canvas, a soft near-white rather than pure white.
- **Surface** (`#ffffff`): cards and raised panels, distinguished from the canvas by being genuinely whiter.
- **Tint** (`#e5edfb`; dark `#1b2230`): a pale blue wash for small filled chips (capability numbers' backdrop is not this, but the experience-icon plate and nav-hover state are).
- **Line** (`#d9e0ea`): hairline dividers and card borders — the resting border colour everywhere except the header cluster, whose boxes sit at full `--ink`.

### Named Rules
**The One-Shadow Rule.** There is exactly one shadow token (`--shadow`), reused verbatim on the header, cards, buttons, the portrait frame and the contact panel. It is never varied in blur or spread to imply multiple elevation levels — depth is binary (flat vs. this one lift), not graduated.

### Dark Mode Tokens & Surface Rules (`:root[data-theme='dark']`)
Dark mode uses a calm, zero-saturation neutral charcoal elevation ladder paired with pure white (`#ffffff`) typography across every text role — never pitch-black voids, never slate/blue tints, and no grey font colors. Hierarchy is carried by type scale, weight, monospace vs. display pairing, and spacing, while blueprint cobalt accents pop cleanly. Every light-mode token in `:root` remains untouched; dark-mode refinements are strictly scoped to `:root[data-theme='dark']`.

- **3-Tier Neutral Surface Elevation:**
  - **Tier 1 — Base Canvas (`--bg: #090909`):** Unified deep neutral black ground across every full-width section (hero, projects, experience, contact, footer), with no hero dot grid in dark mode.
  - **Tier 2 — Elevated Surface (`--surface` / `--bg-surface: #121212`):** Distinct charcoal plane for bounded containers — Field Profile dossier plate (`.dossier-plate`), education cards (`.edu-mini-card`), contact form container (`.contact-form`), blog empty/article containers, code blocks, and media frames.
  - **Tier 3 — Interactive & Nested Surfaces (`--surface-raised` / `--bg-elevated: #191919`, `--surface-hover` / `--bg-hover: #222222`):** Neutral secondary buttons, navbar icon controls, tech stack pills, nested dossier headers/portraits, inline code pills, and contact form input fields (`#191919` inside the `#121212` contact card), lifting to `#222222` on hover for neutral buttons and interactive rows.
- **Soft Off-White Typography (WCAG AAA, Zero Glare):**
  - `--ink: #f2f2f2` for headings, `--body-ink: #e2e2e2` for reading prose, and `--muted: #c8c8c8` for metadata (`11.7:1`–`17.7:1` contrast) — removes harsh `#ffffff`-on-black halation while keeping everything bright and legible.
- **Calm Blueprint Cobalt Accents:**
  - `--action` / `--accent: #2558d4` (hover `#2f66eb`) for filled buttons and active borders.
  - `--link: #79a6f6` (hover `#9cbdf9`) for blue text links, kickers, timeline spine/nodes, focus rings, and syntax keywords (`>= 7.5:1`).
  - `--accent-tint: rgba(255, 255, 255, 0.09)` — pure neutral halo with zero blue background tints or ambient glow gradients in dark mode.
- **Crisp Neutral Hairlines & Subtle Top-Edge Highlights:**
  - Resting card & section divider lines use `1px solid #1f1f1f` (`--line` / `--border`); neutral button, pill, and input borders use `#2a2a2a` (`--line-strong`), strengthening to `#383838` (`--line-hover`) on hover.
  - Elevated cards, buttons, and tag chips carry a faint top-edge inner highlight (`--edge-light: inset 0 1px 0 rgba(255, 255, 255, 0.05)`, strengthening to `--edge-light-strong: inset 0 1px 0 rgba(255, 255, 255, 0.1)` on hover).
- **Glassmorphism Header & Device Mockups:**
  - The fixed header uses translucent deep black (`--bg-nav: rgba(9, 9, 9, 0.82)`) with `backdrop-filter: blur(12px)` (`backdrop-blur-md`) and a `1px solid #1c1c1c` (`--border-nav`) bottom border.
  - Inline SVG device mockups (`LaptopMockup`, `PhoneMockup`) disable ambient background glow gradients in dark mode, neutralize their browser bar (`#121212`) and screen backing (`#080808` / `#060606`), add a subtle `1px` light rim drop-shadow so dark bezels separate cleanly from the charcoal canvas, and apply a gentle `brightness(0.92) contrast(1.03)` filter to laptop screenshots (lifting to `0.98` on hover) to prevent harsh white-box glare.

## Typography

**Display Font:** Bricolage Grotesque (with sans-serif fallback)
**Body Font:** DM Sans (with sans-serif fallback)
**Label/Mono Font:** IBM Plex Mono (with monospace fallback)

**Character:** A confident, slightly condensed grotesque for anything that needs to announce itself (headings), paired with a plain, highly legible humanist sans for reading (body copy), and a monospace held in reserve exclusively for metadata — the pairing reads as "headline / prose / data" rather than a two-font system.

### Hierarchy
Every size below is a custom property in `src/styles/tokens.css`; components reference the token, never the literal.

- **Display** (700, `--h1-size`, line-height 1.06): the `h1` only — one per page, capped at a 14-character measure so it wraps deliberately rather than by accident. Under 700px the token steps down to its own mobile clamp (`clamp(2.4rem, 11vw, 3.2rem)`) rather than continuing the desktop curve.
- **Headline** (600, `--h2-size`, line-height 1.06): section titles (`h2`).
- **Title** (600, `--h3-size`, line-height 1.06): card titles (`h3`) — project names.
- **Entry title** (mono 700, `--text-entry-title`, uppercase): blog post titles on the index and the empty-state stand-in that mirrors them.
- **Brand** (700, 1.8rem, letter-spacing -0.05em): the header wordmark only ("PJ.") — its own fixed size, never reused elsewhere.
- **Body** (400, 1rem, line-height 1.65): running copy, capped at a 38rem (`--measure`) or 62rem (`--measure-lg`) measure depending on context.
- **Description** (400, `--text-desc`, line-height `--leading-desc` 1.6): hero intro, section summaries, project and experience summaries, the contact intro, post ledes. Long-form article bodies use the same size at `--leading-prose` (1.7). Project card descriptions step down to `--text-desc-sm` to suit the narrower card column.
- **Label scale** (mono 600, uppercase, `--tracking-label` 0.08em, `--leading-label` 1.4): **XS** `--text-label` 0.7rem (hero facts, captions, post meta, form labels), **SM** `--text-label-sm` 0.75rem (experience periods, contact links), **MD** `--text-label-md` 0.8rem (stack card titles, back links). The experience organisation and location lines scale with `--text-desc` so they stay in proportion to the role summary. Project cards keep their own tuned sizes: tech-stack heading 0.78rem, tag chips 0.74rem.
- **Nav / CTA** (mono 600): header nav boxes at 0.85rem and project-link CTAs at 0.92rem — control text rather than metadata, so they sit just above the label scale.

Display headings share `--tracking-display` (-0.04em).

### Named Rules
**The Mono-Is-Metadata Rule.** IBM Plex Mono never appears in a sentence a visitor reads start to finish. It marks status, category, or position — eyebrows, kickers, periods, tags — and nowhere else.
**The Snap-To-Step Rule.** Metadata and description sizes snap to their token; a new in-between size needs a reason strong enough to become a token of its own. One-off literals are reserved for geometry (icons, hairlines, optical nudges) and single-use display pieces like the brand.

## Layout

A single centred shell (`--shell-max` 69rem, 1.5rem gutter) holds every section; two-column splits (hero, about, contact) use a shared `minmax(0, 1.1fr) minmax(20rem, 0.8fr)` ratio so the wider content column and the narrower visual/action column repeat as one grammar rather than three different layouts. All two-column splits collapse to a single column together at 900px, and the header drops from floating-pill to a static, full-width bar with the nav wrapping to a second row at 700px.

Vertical rhythm runs on one clamp-based interval (`--section-space`, 3.5–5.5rem) applied as symmetric `padding-block`, so the visible gap between two sections is always double that value. The card-grid home sections (projects, stack) use the tighter `--section-space-compact`; the hero keeps its own top padding but ends on `--section-space`. Non-home pages start `--page-top-space` below the fixed header. Inside sections, a small set of semantic gaps carries the recurring relationships: `--page-heading-gap` (title to content), `--lede-gap` (heading to its lede), `--summary-gap` (item title to summary), `--item-space` (between list entries), `--column-gap-lg` (meta column to content), plus `--card-pad` and `--card-gap` for surfaces.

Project cards use their own internal two-part grid: a summary row (fixed-width media + flexible body) over a details row (two-column problem/architecture vs. outcome/stack), both sharing the same horizontal card padding so the card reads as one consistent frame rather than stacked panels.

## Elevation & Depth

Flat by default, with a single ambient lift used consistently rather than a graduated shadow scale. `--shadow` (light: `0 14px 30px rgba(24, 34, 56, 0.09)`; dark: `0 20px 45px rgba(0, 0, 0, 0.65)`) is the only shadow value in the system, applied identically to the header, project cards, the portrait frame, buttons, the capabilities panel, and the contact panel. Nothing gets a bigger or smaller shadow to signal more or less importance — elevation is binary, not a ladder.

Alternating project cards additionally carry an inset accent border (`inset 0.35rem 0 0 var(--primary)`) stacked with the ambient shadow — a rail, not a second elevation level — so every other card in the list reads as flagged without introducing a new depth cue.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest. The one shadow token marks "this is a raised object" — a card, a button, a panel — and never varies to suggest degrees of raised-ness.

## Shapes

Every corner in the system is square — there is no `border-radius` anywhere in the stylesheet, on buttons, cards, chips, inputs, the portrait frame, or the header pill. Borders are 1px hairlines in `--line` for dividers and `--line-strong` for interactive-control boundaries (the two share a value in light mode and diverge in dark mode, where controls need a stronger edge against the near-black canvas). The recurring accent-bar motif (`--accent-bar`, 2px) is the system's one non-rectangular flourish: a left border used to mark "supporting evidence" text next to hero facts and project detail blocks.

### Named Rules
**The No-Radius Rule.** Nothing in this system gets a rounded corner, ever — not a button, not a chip, not an image frame. Squareness is load-bearing for the "field report / dossier" read; a single rounded element would break the world.

## Components

Every control is a precise object: sharp corners, a defined edge, and hover states led by colour and border. Bordered surfaces may also rise slightly on hover (see **The Slight-Raise Rule**); nothing bounces, scales, or grows.

### Buttons
- **Shape:** square corners (`0px`), 1px border (transparent at rest for filled variants).
- **Primary:** `--primary` background, `--primary-ink` text, `--shadow`, min-height `--control-h` (3.25rem), padding `0.8rem 1.25rem`. Used for the single most important action per context (hero "See my work," contact "Send me an email" uses the inverted `button-light` variant instead since it sits on the blue contact panel).
- **Light (on-panel):** inverts to `--panel-ink` background / `--panel` text — used only inside the blue contact panel, where a blue-on-blue primary button would disappear.
- **Text link:** no fill or border; an underline rendered as a `currentColor` rule sitting under the label (not flush to the baseline), colour shifts to `--primary` on hover. Height-matched to `.button` so the two sit level in a row.

### Chips
- **Tag list** (tech-stack tags): transparent background, 1px `--line` border, `--muted` text, monospace, uppercase-free but tracked. No selected/unselected state — purely informational, so the cursor stays default. Hover: border turns `--action`, text turns `--link`, and the chip rises 1px (no shadow).
- **Experience period:** filled `--tint` background, `--ink` text, no border — a soft badge rather than an outlined chip, distinguishing "when" metadata from "what" tags.

### Cards / Containers
- **Corner style:** square, always.
- **Background:** `--surface` (white / near-black), distinct from the `--background` canvas behind it.
- **Shadow strategy:** the one ambient `--shadow` token (see Elevation & Depth); alternating project cards add the inset accent rail.
- **Border:** none at rest on project/capability cards; a top hairline (`--line`) separates the summary and details halves of a project card.
- **Internal padding:** `--card-pad` (clamp 1.5–2.25rem), or `--card-pad-lg` (clamp 2.5–5rem) for the contact panel specifically.

### Navigation
- **Style:** a floating pill header (border + blurred `--header-surface` background at 85% opacity, `backdrop-filter: blur(14px)`) fixed to the viewport top.
- **Layout:** a three-column grid — brand hard left, nav boxes centred in the header regardless of how wide the shell gets, icon squares hard right. The desktop header carries no contact CTA of its own — that emphasis lives in the contact panel at the foot of the page and in the mobile overlay's footer.
- **Link boxes:** every nav item is an outlined box at `--control-h-sm` (2.95rem) carrying a leading 17px lucide icon and a mono uppercase label (0.85rem, `0.08em` tracking — sized up from the base Label step to fill the nav box's larger footprint). Borders sit at full `--ink` strength at rest — the header is the one place the system uses a hard edge rather than `--line-strong`, so the cluster reads as a row of equal, deliberate objects.
- **Link states:** because the edge is already at full strength, hover fills with `--tint` instead of darkening the border. The current page inverts (`--ink` fill, `--background` text) rather than shifting colour, so "you are here" survives at a glance.
- **Icon controls** (GitHub, LinkedIn, theme toggle): identical square footprint (`--control-h-sm`) and the same `--ink` border, so icon-only and labelled boxes sit in one unbroken row; hover fills with `--tint` to match the nav boxes.
- **Mobile (≤900px):** the whole cluster collapses to a single hamburger square; nav moves into a dismissible overlay panel (scrim + focus trap + Escape) whose links keep the same icons at 18px, set in the display face at 1.35rem.

### Experience Timeline (signature component)
A vertical rail (`border-left`) running from a heading icon down through each entry, with a small filled square marker (`--exp-marker`, not a circle — consistent with the no-radius rule) positioned on the rail at each item's title baseline. Role titles are set in monospace/uppercase rather than the display font, which is the one place the system deliberately breaks its own "mono is metadata only" rule — the intent is for the timeline to read like a log rather than a résumé list.

## Do's and Don'ts

### Do:
- **Do** keep every corner square (`border-radius: 0`) on any new component — this is the system's most load-bearing rule.
- **Do** reuse the single `--shadow` token verbatim rather than authoring a new blur/spread value for a "more important" surface.
- **Do** reserve `--font-mono` for metadata (labels, timestamps, tags, kickers) and keep it uppercase and letter-spaced when it is.
- **Do** use `--accent-strong` rather than `--accent` for any text or focus-ring use of coral; reserve plain `--accent` for graphics-scale marks like the status dot.
- **Do** lead hover states with colour and border. **The Slight-Raise Rule:** bordered surfaces may add a small upward translate on hover — 1px for chips, 2px for cards (education cards, which also take `--shadow-md`), up to 4px for device mockups — and nothing larger. Never scale on hover; the theme-toggle icon's rotate/scale swap remains the one exception. Raises apply only on fine-pointer hover (`(hover: hover) and (pointer: fine)`), use `--m-in`/`--m-out` with `--ease`, and are dropped under `prefers-reduced-motion` (the colour and border change stays).

### Don't:
- **Don't** introduce a second shadow value or a multi-level elevation scale — depth in this system is binary, not graduated.
- **Don't** round any corner, on any component, for any reason — a single rounded element breaks the dossier/field-report read that the rest of the system is built on.
- **Don't** set body copy or multi-sentence content in the monospace font — it is reserved for short, tracked, uppercase metadata only.
- **Don't** add decorative motion (bounce, gradient shimmer) — the motion budget is functional: hover colour/border shifts with the slight raise above, the theme-toggle's icon swap, scroll entrances (`--m-enter`, `--ease-enter`), and the experience spine.
