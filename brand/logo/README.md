# Sentinel logo

The **Lens**: an angular eye with a `#f71c68` diamond pupil. Picked by Graham on 2026-12-12. It's the logo for Sentinel (the ecosystem) and every Sentinel product.

## Files

| File                                                  | Use                                                            |
| ----------------------------------------------------- | -------------------------------------------------------------- |
| `sentinel-mark.svg`                                   | the mark on dark backgrounds (light lines)                     |
| `sentinel-mark-dark.svg`                              | the mark on light backgrounds (dark lines)                     |
| `sentinel-wordmark.svg`                               | mark + "Sentinel" on dark backgrounds, text as paths           |
| `sentinel-wordmark-dark.svg`                          | mark + "Sentinel" on light backgrounds                         |
| `sentinel-app-icon.svg`                               | square, full-bleed app icon source (the OS rounds the corners) |
| `favicon.svg`, `favicon.ico`                          | site favicon (ico holds 16, 32 and 48 px)                      |
| `png/app-icon-1024.png`                               | iOS App Store / Expo `icon`, opaque, no alpha                  |
| `png/apple-touch-icon.png`                            | 180 px, for `<link rel="apple-touch-icon">`                    |
| `png/icon-192.png`, `png/icon-512.png`                | web manifest icons                                             |
| `png/favicon-16.png`, `png/favicon-32.png`            | PNG favicons                                                   |
| `png/mark-512.png`, `png/mark-dark-512.png`           | transparent mark for docs and posts                            |
| `png/wordmark-1200.png`, `png/wordmark-dark-1200.png` | transparent wordmark for headers, social and press             |

## Rules

- The pupil is always `#f71c68`. It counts as the one accent in a view.
- Lines are `#ececee` on dark and `#0a0a0b` on light. No other colors, gradients, shadows or outlines.
- Keep clear space of half the mark's height on every side. Don't rotate, stretch or redraw it.
- Below 24 px use the favicon (mark on its dark tile), not the bare mark.
- Product lockups: the wordmark, then the product name in `--muted`, e.g. "Sentinel **Code**". Set the product name in the site font; only "Sentinel" is fixed as paths.

## Rebuilding

The SVGs come from `tools/build.py` (needs `fonttools` and Inter SemiBold). PNGs come from `tools/render.js` (Playwright), and `favicon.ico` from ImageMagick:

```
python3 brand/logo/tools/build.py brand/logo
node brand/logo/tools/render.js brand/logo/tools/jobs.json
magick brand/logo/png/favicon-16.png brand/logo/png/favicon-32.png <48px png> brand/logo/favicon.ico
```
