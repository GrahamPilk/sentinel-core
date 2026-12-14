# Sentinel logo

The **planet**: a 3D sphere of white points with uneven spacing (close together on the land, spread out over the oceans), joined by fine lines, with a thin dotted ring and a `#f71c68` moon. Picked by Graham on 2026-12-13, replacing the Lens. It's the logo for Sentinel (the ecosystem) and every Sentinel product.

Settings: thin ring, 220 dots, 30% spacing variety, 25° tilt, 19° angle, moon on the right. They live in `tools/planet.js` (`SETTINGS` and `POSE`). Live preview with controls: https://claude.ai/artifact/1phB6nQYD8T5GBXAiWEkcR

## Detail levels

Hundreds of dots turn to grey fuzz when small, so the mark comes in three levels. Use the one that fits the size it will be seen at.

| Level | Files                                                                            | Use                                                                                                          |
| ----- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Full  | `sentinel-mark.svg`, `sentinel-mark-dark.svg`                                    | 200 px and up: splash screens, site hero, print, video. The far side shows through faintly.                  |
| Icon  | `sentinel-mark-icon.svg`, `sentinel-mark-icon-dark.svg`, `sentinel-app-icon.svg` | 40 to 200 px: app icon, headers, the wordmark. Bigger dots, heavier lines, front side only.                  |
| Small | `sentinel-mark-small.svg`, `sentinel-mark-small-dark.svg`, `favicon.svg`         | Under 40 px: favicons, tabs, taskbars, product lockups in nav bars. Solid planet with the network etched in. |

`-dark` files are for light backgrounds (dark points).

## Files

| File                                                             | Use                                                            |
| ---------------------------------------------------------------- | -------------------------------------------------------------- |
| `sentinel-wordmark.svg`, `sentinel-wordmark-dark.svg`            | icon-level mark + "Sentinel", text as paths                    |
| `sentinel-app-icon.svg`                                          | square, full-bleed app icon source (the OS rounds the corners) |
| `favicon.svg`, `favicon.ico`                                     | site favicon (ico holds 16, 32 and 48 px)                      |
| `png/app-icon-1024.png`                                          | iOS App Store / Expo `icon`, opaque, no alpha                  |
| `png/apple-touch-icon.png`                                       | 180 px, for `<link rel="apple-touch-icon">`                    |
| `png/icon-192.png`, `png/icon-512.png`                           | web manifest icons (opaque, full-bleed)                        |
| `png/favicon-16.png`, `png/favicon-32.png`, `png/favicon-48.png` | PNG favicons                                                   |
| `png/mark-1200.png`, `png/mark-dark-1200.png`                    | transparent full mark for docs, posts and press                |
| `png/wordmark-1200.png`, `png/wordmark-dark-1200.png`            | transparent wordmark for headers, social and press             |

## Rules

- The moon is always `#f71c68`. It's the logo's only colour and counts as the one accent in a view.
- Points and lines are `#ececee` on dark and `#0a0a0b` on light, at the opacities the generator sets. No other colours, gradients, outlines or drop shadows.
- The soft halos on some points are part of the mark. They're the one exception to the brand's flat rule; UI stays flat.
- Keep clear space of half the mark's height on every side. Don't rotate, stretch or redraw it; change `tools/planet.js` and rebuild instead.
- Below 40 px use the small level, and below 24 px the favicon tile.
- Product lockups: the wordmark, then the product name in `--muted`, e.g. "Sentinel **Code**". Set the product name in the site font; only "Sentinel" is fixed as paths. The dot on the i is round, like the moon; when the wordmark stands alone without the planet, the dot may take the `#f71c68` accent.
- Motion (the planet turning, the moon orbiting) is fine for splash screens and the site hero. It stops under `prefers-reduced-motion`.

## Rebuilding

Everything comes from `tools/planet.js` (seeded, so the output is the same every time). `tools/build.js` writes the SVGs and `tools/jobs.json`; `tools/render.js` (Playwright) writes the PNGs; ImageMagick makes `favicon.ico`. `tools/wordmark.json` holds "Sentinel" as a path; rebuild it with `tools/wordmark.py` (needs `fonttools` and Inter SemiBold) only if the font changes.

```
node brand/logo/tools/build.js brand/logo
node brand/logo/tools/render.js brand/logo/tools/jobs.json
convert brand/logo/png/favicon-16.png brand/logo/png/favicon-32.png brand/logo/png/favicon-48.png brand/logo/favicon.ico
```
