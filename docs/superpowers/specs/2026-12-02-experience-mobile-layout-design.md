# Experience mobile layout

## Intent
On mobile, show each experience date and company button on one row, with enough
padding and vertical rhythm to make the entries readable and comfortable to scan.

## Goals and constraints
- Keep the existing desktop layout, content, colors, and button styling.
- Keep each date and its company button side by side on mobile, including narrow
  screens.
- Add row spacing and readable line-height without changing the rest of the
  section.
- Use the existing React component and Tailwind utility conventions.

## Approaches
- **Mobile flex row (chosen):** dates and buttons share a row; compact responsive
  button padding and row spacing preserve the layout on narrow screens.
- **Keep the mobile stack:** would preserve current spacing but would not meet the
  requested side-by-side layout.
- **Redesign the section:** unnecessary for this localized responsive fix.

## Visual direction
- Palette: retain paper white (`#FFFFFF`), pale blue (`#EEF4FF`), button blue
  (`#3B82F6`), muted date gray (`#6B7280`), ink (`#000000`), and the existing
  green wordmark accent (`#1ABC55`).
- Type: retain the existing sans-serif; use the current small date sizing with
  comfortable line-height.
- Layout: left-align dates and place buttons at the opposite end of the row.

```text
Current mobile
[2024–Present]
             [☆ MideCode]

Chosen mobile
[2024–Present]             [☆ MideCode]
[2025–Present]             [☆ Extern]
[2025–2026]                [☆ Zendsolv]
```

## Principles
Keep dates quick to scan, preserve the recognizable company pills, and use
consistent spacing to give each entry room without adding decoration.

## Non-goals
No content changes, new dependencies, or general visual refresh.
