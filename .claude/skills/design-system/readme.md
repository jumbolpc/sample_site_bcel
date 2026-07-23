# BCEL Design System

Design system for **BCEL** (Banque Pour Le Commerce Exterieur Lao Public / ທະນາຄານການຄ້າຕ່າງປະເທດລາວ), a Lao commercial bank. Built from a single asset the user provided directly: `uploads/logo.png` (the BCEL circular mark — navy ring, red "ບົດຕລ/BCEL" band, yellow dok-champa-style flower). No codebase, Figma file, or slide deck was attached, so this is a from-scratch brand system: colors were derived by sampling the logo; components are a standard primitive set sized to a retail-banking product; the mobile UI kit is an original interpretation demonstrating the system, not a recreation of an existing BCEL product.

**Sources provided:** `uploads/logo.png` only. No GitHub repo, Figma link, or deck was given — if any exist, attach them and this system can be refined against real screens/specs.

**Font substitution flagged:** the user asked for **Phetsarath OT** (a 2005 government-issued Lao font) for Lao text. That exact family isn't available on any webfont CDN, so this system loads **"Phetsarath"** from Google Fonts instead — a modern OFL-licensed revival for the same script, visually close but not pixel-identical. If you have the original Phetsarath OT `.ttf`/`.otf` files, upload them and they'll be swapped into `tokens/fonts.css` as self-hosted `@font-face` rules. English content uses **Times New Roman** (system font, no download needed) as requested.

## Content fundamentals

- **Bilingual by default.** Every customer-facing surface should carry Lao first (or Lao alongside English), matching how the logo itself pairs Lao script with the Latin "BCEL" wordmark. Use `var(--font-lao)` for Lao runs and `var(--font-en)` for English/numerals — don't force one font over both scripts.
- **Formal, reassuring tone.** Banking copy is direct and procedural: state the action and the amount/account plainly ("Transfer of 500,000 LAK complete", "Confirm Transfer", "Send 500,000 LAK to Somchai V.?"). Avoid casual phrasing, jokes, or exclamation-heavy copy — trust and clarity over personality.
- **No emoji.** Financial UI stays typographic; status is communicated with color/badges, not emoji glyphs.
- **Numbers are first-class content.** Amounts are always paired with a currency code (LAK/USD/THB) and use thousands separators (2,450,000). Never show a bare number as a balance.
- **Second person for instructions, third person for records.** "Send 500,000 LAK to Somchai V.?" (you-directed action) vs. "Salary Deposit" / "EDL Bill Payment" (ledger-style transaction labels, no pronouns).

## Visual foundations

- **Color:** Red (`--red-600 #D91920`) is the primary brand color — headers, primary buttons, key numerals — chosen deliberately over blue/navy so BCEL doesn't read like the many Lao/regional banks that lead with blue. Navy (`--navy-700 #211E60`) is now the secondary accent (secondary buttons, understated UI chrome). Gold (`--gold-400 #F0C419`) is a sparing accent (avatars, small highlights), echoing the logo's flower. Max two brand colors visible at once on any one screen (red + one accent), on white/light-gray surfaces.
- **Type:** Times New Roman (English) paired with Phetsarath (Lao), both serif/traditional in character to read as an established institution rather than a trendy fintech. Bold weight for numerals and headings, regular for body/helper text.
- **Backgrounds:** flat colors only — no gradients, no photography, no illustration, no texture/pattern. Screens alternate between a solid red header block (rounded at the bottom corners) and a light gray page body (`--surface-page`). No full-bleed imagery anywhere in this system yet (none was supplied).
- **Animation:** minimal — short (120–150ms) ease transitions on hover/press only (background color, toggle slide, tooltip fade). No bounces, no page-transition choreography.
- **Hover state:** buttons darken one step (`--brand-primary-hover`, `--brand-accent-hover`); ghost/secondary buttons gain a faint navy tint background (`--navy-50`).
- **Press/disabled:** press darkens further (`--brand-primary-active`); disabled drops opacity to 50% and blocks the pointer.
- **Borders:** hairline 1px `--border-default` (light gray) separates cards/list rows from the page; a slightly stronger `--border-strong` outlines secondary buttons and unchecked form controls.
- **Shadows:** soft and low-contrast — `--shadow-sm` for resting cards/rows, `--shadow-md` for floating toasts/tooltips, `--shadow-lg` for modals. All shadows are navy-tinted, not pure black, to stay warm with the palette.
- **Corner radii:** `--radius-sm` (4px, checkboxes), `--radius-md` (8px, buttons/inputs), `--radius-lg` (14px, cards/dialogs), plus full pill/circle for switches, tags, badges and avatars.
- **Cards:** white surface, 1px light-gray border, `--shadow-sm`, 14px radius, no colored left-border accent.
- **Transparency/blur:** the modal scrim is the only translucent surface (`rgba(navy, 0.45)`); no blur/glass effects elsewhere.
- **Imagery vibe:** none supplied yet — no photography exists in this system. If/when product photography is added, prefer natural daylight tones (warm-neutral) consistent with the logo's warm gold, not cool/blue-tinted stock photography.

## Iconography

No icon font, sprite sheet, or icon SVGs came with the provided assets — only the logo PNG. This system substitutes **Lucide** icons (stroke-based, similar weight to what a banking app typically uses), loaded live from `unpkg.com/lucide-static` — flagged here as a substitution. If BCEL has an existing icon set (app icon font, SVG sprite, etc.), attach it and these will be swapped for the real assets. No emoji, no unicode-glyph icons are used anywhere in this system.

## Components

Standard primitive set (no existing component library was provided, so this follows the default set from the create-design-system process, sized to a banking product):

**Forms** — Button, IconButton, Input, Select, Checkbox, Radio, Switch
**Feedback** — Badge, Tag, Toast, Tooltip
**Navigation** — Tabs
**Overlay** — Dialog
**Data** — Card

### Intentional additions
- `IconButton` — not in the source (there is no source); added because the Lucide substitution needed a consistent tappable wrapper for icon-only actions in headers/toolbars.

## Index

- `styles.css` — root stylesheet, imports everything below
- `tokens/` — `colors.css`, `typography.css`, `spacing.css` (incl. radius/shadow), `fonts.css` (`@font-face`/CDN font imports)
- `assets/logo.png` — the BCEL mark (only real asset provided)
- `guidelines/` — foundation specimen cards: color (primary/neutral/semantic), type (Lao/English/scale), spacing (scale, radius & shadow), brand (logo, clearspace)
- `components/forms/` — Button, IconButton, Input, Select, Checkbox, Radio, Switch
- `components/feedback/` — Badge, Tag, Toast, Tooltip
- `components/navigation/` — Tabs
- `components/overlay/` — Dialog
- `components/data/` — Card
- `ui_kits/mobile-banking/` — "BCEL One" click-through app demo (Login, Home, Transfer, Account)
- `SKILL.md` — portable skill file for use in Claude Code
- `thumbnail.html` — homepage tile
