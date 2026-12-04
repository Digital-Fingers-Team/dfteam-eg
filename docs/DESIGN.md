# Design notes

## Sources

- **Logo:** the circular DF Team emblem (`assets/img/brand/df-badge-source.jpg`). The header mark redraws its upright, bevelled "DF" letters as SVG so they stay sharp at small sizes; the full emblem appears on the About page and in structured data.
- **Colours and tokens:** the brand board (`brand-board-reference.jpg`): brand `#6A5CFF` / `#8B7CFF` (dark), ink `#0B0F1A`, surfaces `#F8FAFF` / `#111827`, borders `#E2E8F0` / `#1F2937`, muted `#64748B` / `#94A3BB`. Its tagline “Ideas · Code · Impact” is used once, on the home page.
- **Not taken from the board:** gradients, glows, the rocket illustration and the pill buttons. They conflict with the brief (no gradients, neon, decorative illustrations or pills).

## Principles

1. **Content first.** Every block on a page answers a reader’s question. There are no decorative statistics: the four numbers on the home page are counts of what the site actually lists.
2. **Editorial structure.** Hairline rules, numbered section headings and table-like indexes instead of card grids. Projects and papers are lists you can scan, then detail pages you can read.
3. **One accent.** The brand purple marks links, the current page, focus rings and status. Everything else is ink on paper (or paper on ink in dark mode).
4. **Honest status.** Project status and research evidence type are shown with a shape and a word, never colour alone: filled square = live demo, dashed = not hosted, and the research kind (simulation, exploratory, pre-registered, protocol).
5. **Bilingual by construction.** Arabic is the default (RTL). Layout uses CSS logical properties, so one stylesheet serves both directions. English titles inside Arabic pages are isolated (`dir="ltr"`) so punctuation stays in place.

## Type

IBM Plex Sans Arabic for both scripts (one family, consistent weight and rhythm), IBM Plex Mono for numerals and code-like labels. Only weights 400 and 600 are loaded. Body text is 17 px with 1.75 line height in Arabic and 1.65 in English, kept under about 66 characters per line.

## Accessibility

- Contrast: body text and links meet WCAG AA in both themes (links `#4F3FE0` on white is 6.7:1; buttons `#5546F0` with white is 7.5:1).
- Skip link, visible focus ring, `aria-current` on navigation, labelled filter buttons with `aria-pressed`, a live region that announces the number of projects shown.
- Every page works without JavaScript; the script only adds the theme toggle, the mobile menu and the project filter.
- `prefers-reduced-motion` and `prefers-color-scheme` are respected.

## Performance

No framework and no third-party requests. CSS is one file (~35 KB uncompressed); JavaScript is one small deferred file. Fonts are self-hosted WebFont subsets selected by `unicode-range`, and the main face is preloaded. Images are WebP with `srcset`, explicit dimensions and lazy loading below the fold.
