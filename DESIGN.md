# Design System: WedStories (Impeccable — Paper and Instruments)

## Creative North Star

**Paper and Instruments.** Surfaces are chroma-0 neutral gallery paper (`--ws-paper`) and type is crisp archival ink (`--ws-ink`), letting the photographs supply every ounce of warmth and color. Kinpaku gold (`--ws-kinpaku`) appears strictly as jewelry (a 1px hairline seam or lit indicator dot, never text on paper). Patina (`--ws-patina-deep` / `--ws-patina-ink`) carries accessible focus rings and interactive states. Vermilion (`--ws-vermilion`) is reserved strictly for error states. One consistent light theme everywhere.

## Tokens (`src/styles/index.css`)

- **Paper Surfaces:**
  - `--ws-paper`: `oklch(97.8% 0 0)` — primary canvas
  - `--ws-paper-raised`: `oklch(99.5% 0 0)` — elevated interactive controls, image mats, inputs
  - `--ws-paper-deep`: `oklch(94.5% 0 0)` — alternating editorial bands & enquiry blocks
  - `--ws-gray`: `oklch(91% 0 0)` — subtle divider / skeleton base
- **Ink & Borders:**
  - `--ws-ink`: `oklch(13% 0 0)` — headings & primary ink fills
  - `--ws-text`: `oklch(22% 0 0)` — primary body text (`16px` floor)
  - `--ws-text-muted`: `oklch(44% 0 0)` — accessible secondary metadata (`>= 7:1` on paper)
  - `--ws-rule`: `oklch(13% 0 0 / 0.10)` — structural hairlines
  - `--ws-edge`: `oklch(13% 0 0 / 0.36)` — interactive control borders
- **Jewelry & State:**
  - `--ws-kinpaku`: `oklch(84% 0.19 80.46)` — jewelry accent hairlines & indicator dots only
  - `--ws-patina-deep`: `oklch(44% 0.08 188)` — focus rings & interactive indicators
  - `--ws-patina-ink`: `oklch(36% 0.08 188)` — accessible colored text on paper
  - `--ws-vermilion`: `oklch(50% 0.16 30)` — error notices only

## Typography

- **Display / Editorial Headings:** `Cormorant Garamond`, Georgia, serif (`text-wrap: balance`, tracking `-0.02em` to `-0.03em`)
- **Body & Controls:** `Albert Sans`, system-ui, sans-serif (`16px` / `1rem` body floor, `45ch–68ch` measure, `text-wrap: pretty`)
- **Machine & Metadata (`The Mono Means Machine Rule`):** `JetBrains Mono`, `ui-monospace`, monospace (`11px–12px` floor, `font-variant-numeric: tabular-nums`, uppercase `0.12em` tracking strictly for dates, locations, frame counts, and category tags)

## Motion & Craft Rules

- **No hidden-on-load sections:** Content renders visible by default (`opacity: 1`); no generic `opacity: 0` scroll fade-ins across every section.
- **Authored focal moments:** Hero scroll parallax + scale settle, spring `layoutId` active category indicator on Portfolio, smooth Lightbox transitions, and stationary hover containers whose child image performs a subtle scale transition.
- **No decorative clutter:** No eyebrow kickers above headings, no numbered section markers (`01 / 02 / 03`), no dark section backgrounds interrupting the light paper rhythm, and no identical card grids.
- **Browser Surfaces:** Styled `::selection`, `:focus-visible`, `::-webkit-scrollbar`, `text-underline-offset`, and `tabular-nums`.
