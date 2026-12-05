# Color system — Graphite / Copper / Teal

This is the project's colour standard. It is **Cupra-inspired**, not a reproduction of the Cupra
brand: graphite surfaces, copper as the action colour and a cool teal for data and learning
feedback. Every new screen, component and state must use the semantic tokens described here.

## 1. Principles

1. **Dark first, graphite always.** Large surfaces sit between `#07090c` and `#1b232a`. Avoid pure
   black and pure white for large areas; the interface should feel like brushed metal, not a void.
2. **Copper means "you can act here".** Active navigation, slider fills, focus rings, primary
   buttons, selection and the active preset use copper.
3. **Teal means "the camera is telling you something".** The histogram, exposure needle, teaching
   tips, eyebrows and ambient glows use teal. It is the data/learning channel.
4. **Status colours are reserved.** Mint, amber and red only communicate exposure state, clipping
   or errors. Never use them as decoration.
5. **Components consume semantic tokens.** A component must not hard-code a brand hex. The only
   exceptions are the scene illustration and the translucent black/white overlays used inside it.
6. **The scene is content, not chrome.** `SCENE_PALETTES` describes photographic lighting moods
   across the four illustrations (street, landscape, interior, stage) and is intentionally
   independent from the UI palette.

## 2. Token layers

```
Brand primitives          Semantic tokens                 Components
--graphite-*      ──▶     --bg, --surface-*, --text-*     ──▶   buttons, cards, rails
--copper-*        ──▶     --primary, --primary-text        ──▶   actions and active states
--teal-*          ──▶     --accent, --accent-text          ──▶   data and learning feedback
                          --success / --warning / --danger ──▶   exposure status
```

Primitives are fixed. The theme switch only redefines semantic tokens under `[data-theme="light"]`,
so changing a theme never requires touching a component.

## 3. Brand primitives

| Family   | Step | Hex       | Role                                     |
| -------- | ---- | --------- | ---------------------------------------- |
| Graphite | 950  | `#07090c` | Page background (dark)                   |
| Graphite | 900  | `#0b0e12` | Elevated background                      |
| Graphite | 800  | `#13181e` | Deep panels                              |
| Graphite | 700  | `#1a2027` | Raised panels                            |
| Graphite | 600  | `#232b34` | Hover surfaces                           |
| Graphite | 500  | `#303a44` | Strong borders and inactive controls     |
| Graphite | 400  | `#4b5661` | Disabled text on dark                    |
| Graphite | 300  | `#6f7a86` | Muted text on light                      |
| Graphite | 200  | `#a7b0b9` | Secondary text on dark                   |
| Graphite | 100  | `#d5dae0` | High-emphasis text on dark               |
| Graphite | 050  | `#f1f3f5` | Light-theme inverse surface              |
| Copper   | 200  | `#f0d3bd` | Copper tint on light                     |
| Copper   | 300  | `#e3b28d` | Copper text on dark                      |
| Copper   | 400  | `#d19363` | Hover copper                             |
| Copper   | 500  | `#b87345` | **Brand copper** — primary action (dark) |
| Copper   | 600  | `#9a5a31` | Pressed copper                           |
| Copper   | 700  | `#7a431f` | Copper shade on light                    |
| Teal     | 200  | `#bfe9ee` | Teal tint                                |
| Teal     | 300  | `#7fd4e0` | Teal text on dark                        |
| Teal     | 400  | `#4fb3c4` | **Brand teal** — data accent (dark)      |
| Teal     | 500  | `#2f8fa3` | Teal mid-tone                            |
| Teal     | 600  | `#1f6f80` | Teal pressed                             |
| Teal     | 700  | `#14515e` | Teal shade on light                      |

## 4. Semantic tokens — dark theme (default)

| Token                | Value                   | Use                                   |
| -------------------- | ----------------------- | ------------------------------------- |
| `--bg`               | `#07090c`               | Page background                       |
| `--bg-elevated`      | `#0b0e12`               | Header, elevated shell                |
| `--surface-1`        | `#10151a`               | Cards and panels                      |
| `--surface-2`        | `#151b21`               | Inputs, chips, nested surfaces        |
| `--surface-3`        | `#1b232a`               | Pressed / selected surfaces           |
| `--surface-hover`    | `#222b33`               | Hover surface                         |
| `--surface-inverse`  | `#f1f3f5`               | Inverted surface                      |
| `--border`           | `rgba(167,176,185,.14)` | Default hairline                      |
| `--border-strong`    | `rgba(167,176,185,.26)` | Hover and emphasis borders            |
| `--text`             | `#eef1f4`               | Primary text                          |
| `--text-secondary`   | `#b4bdc6`               | Supporting copy                       |
| `--text-muted`       | `#8d99a4`               | Labels and metadata                   |
| `--primary`          | `#b87345`               | Copper fills, focus ring, slider fill |
| `--primary-strong`   | `#9a5a31`               | Pressed copper                        |
| `--primary-soft`     | `rgba(184,115,69,.16)`  | Copper tinted background              |
| `--primary-text`     | `#e3b28d`               | Copper text on dark surfaces          |
| `--primary-contrast` | `#140f0b`               | Text on copper fills                  |
| `--accent`           | `#4fb3c4`               | Teal data strokes, needle, icons      |
| `--accent-soft`      | `rgba(79,179,196,.14)`  | Teal tinted background                |
| `--accent-text`      | `#7fd4e0`               | Teal text on dark surfaces            |
| `--success`          | `#5ed6a0`               | Correct exposure                      |
| `--warning`          | `#f0b45e`               | Overexposure / caution                |
| `--danger`           | `#f07373`               | Underexposure / clipping / errors     |

## 5. Semantic tokens — light theme overrides

| Token                | Value                  | Use                           |
| -------------------- | ---------------------- | ----------------------------- |
| `--bg`               | `#f3f1ee`              | Warm graphite paper           |
| `--bg-elevated`      | `#ece9e5`              | Header and shell              |
| `--surface-1`        | `#ffffff`              | Cards and panels              |
| `--surface-2`        | `#f8f6f3`              | Inputs and nested surfaces    |
| `--surface-3`        | `#efebe6`              | Pressed / selected surfaces   |
| `--surface-hover`    | `#e9e4dd`              | Hover surface                 |
| `--surface-inverse`  | `#12161b`              | Inverted surface              |
| `--border`           | `rgba(28,32,36,.12)`   | Default hairline              |
| `--border-strong`    | `rgba(28,32,36,.22)`   | Hover and emphasis borders    |
| `--text`             | `#171a1e`              | Primary text                  |
| `--text-secondary`   | `#495057`              | Supporting copy               |
| `--text-muted`       | `#626b74`              | Labels and metadata           |
| `--primary`          | `#a45c2a`              | Copper fills and focus ring   |
| `--primary-strong`   | `#84471e`              | Pressed copper                |
| `--primary-soft`     | `rgba(164,92,42,.10)`  | Copper tinted background      |
| `--primary-text`     | `#8a4a1e`              | Copper text on light surfaces |
| `--primary-contrast` | `#ffffff`              | Text on copper fills          |
| `--accent`           | `#0f6f80`              | Teal data strokes and icons   |
| `--accent-soft`      | `rgba(15,111,128,.10)` | Teal tinted background        |
| `--accent-text`      | `#0b5a68`              | Teal text on light surfaces   |

Success, warning and danger keep their darker accessible values in the light theme:
`#116c33`, `#8a5306` and `#b91c1c`.

## 6. Pairing rules

- **Text on a surface:** `--text` or `--text-secondary`. Use `--text-muted` only for labels,
  metadata and secondary hints.
- **Copper text:** use `--primary-text`, never `--primary`, on dark surfaces. `--primary` is a fill
  colour first; on light surfaces it also passes as text but the text token is still preferred.
- **Text on copper:** use `--primary-contrast`. It is dark in the dark theme and white in the light
  theme, so the skip link and text selection remain AA in both. Compact active controls (the
  language toggle) use a `--primary` fill for the same reason; `--primary-strong` is reserved for
  pressed states and never carries small text.
- **Teal:** use `--accent-text` for text and `--accent` for strokes, dots, needles and icons.
- **Tinted backgrounds:** use the matching `*-soft` token, never `color-mix` with an arbitrary alpha
  unless the component needs a border mix.
- **Status:** pair the colour with a label or icon. Colour alone is never the only signal.
- **Focus:** `--focus-ring` is copper. Do not replace it with a teal ring; focus is an action.
- **Charts:** copper-to-teal gradients are allowed for fills; the line/stroke itself is teal.

## 7. Accessibility

The palette was chosen against WCAG 2.2 AA:

| Pair                           | Ratio |
| ------------------------------ | ----- |
| Dark text / surface-1          | 16.19 |
| Dark secondary / surface-1     | 9.64  |
| Dark muted / surface-1         | 6.31  |
| Dark copper text / surface-1   | 9.63  |
| Dark teal text / surface-1     | 10.83 |
| Dark copper fill / background  | 5.29  |
| Dark text on copper            | 5.06  |
| Light text / surface-1         | 17.46 |
| Light secondary / surface-1    | 8.18  |
| Light muted / surface-1        | 5.42  |
| Light muted / page background  | 4.81  |
| Light copper text / surface-1  | 6.82  |
| Light teal text / surface-1    | 7.85  |
| Light copper fill / background | 4.50  |
| Light text on copper           | 5.07  |

Rules:

- Normal text needs **4.5:1**; large text and UI boundaries need **3:1**.
- Do not place `--text-muted` on `--surface-3` in the light theme without checking contrast.
- Verify with Lighthouse in both themes. For the dark run, launch Chrome with `--force-dark-mode`.
- The inline script in `index.html`, `ThemeStore` and `manifest.webmanifest` must all use the same
  `theme-color` / `background_color` values: `#07090c` (dark) and `#f3f1ee` (light).

## 8. Changing the palette

1. Edit the primitives and semantic tokens in `src/styles/_tokens.scss`.
2. Update the three theme-colour entry points: `ThemeStore`, the inline script in `index.html` and
   `public/manifest.webmanifest`.
3. Run `npm run format`, `npm run build`, `npm run lint` and `npm run test:ci`.
4. Run Lighthouse with the light theme and with `--force-dark-mode`.
5. Do a visual pass at 1440, 1280, 1024, 768 and 390 px in both themes and both languages.
6. If a component needs a new semantic role, add it to both themes and document it in this file.

## 9. Files

- `src/styles/_tokens.scss` — primitives and semantic tokens.
- `src/app/core/services/theme.store.ts` — `theme-color` synchronisation.
- `src/index.html` — first-paint theme and `theme-color`.
- `public/manifest.webmanifest` — install colours.
- `src/app/core/constants/scene-palettes.ts` — photographic scene palettes (exempt from UI rules).
- `public/favicon.svg` and `public/icons/icon.svg` — app mark in graphite, copper and teal.
