# Design System — Laptop Wrapped 2026

Generated via `ui-ux-pro-max-skill` (`scripts/search.py --design-system`) and anchored for this project.

## Direction & Style
- **Style:** Dark Editorial + Minimalist Swiss Telemetry
- **Mood:** Developer-native, high contrast, terminal-precise, zero bloat
- **Iconography:** Lucide React SVG icons only (never raw emojis as icons)

## Color Palette
- `--color-background`: `#020617` (deep slate obsidian)
- `--color-card`: `#0E1223` (elevated telemetry panel)
- `--color-muted`: `#1A1E2F` (secondary surface)
- `--color-primary`: `#0F172A`
- `--color-secondary`: `#1E293B`
- `--color-accent`: `#22C55E` (terminal emerald CTA & highlights)
- `--color-foreground`: `#F8FAFC`
- `--color-muted-foreground`: `#94A3B8`
- `--color-border`: `#334155`
- `--color-destructive`: `#EF4444`

Interactive finale accent presets:
- Emerald (`#22C55E`)
- COSMIC Cyan (`#38BDF8`)
- Amber Terminal (`#F59E0B`)

## Typography
- **Sans / Editorial:** `IBM Plex Sans` (300, 400, 500, 600, 700)
- **Mono / Telemetry:** `JetBrains Mono` (400, 500, 600, 700)
- Use `tabular-nums` for all counters, timestamps, and charts.

## Motion & Accessibility Rules
- Wrap application in Framer Motion `<MotionConfig reducedMotion="user">`
- Smooth transitions (150–300ms) for hovers and interactive toggles
- Explicit `cursor-pointer` on all interactive buttons, bars, and cards
- Visible keyboard focus rings (`focus-visible:outline-2 focus-visible:outline-offset-2`)
- Responsive layout tested from `375px` mobile through `1440px` desktop
