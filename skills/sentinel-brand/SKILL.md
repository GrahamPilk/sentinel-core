---
name: sentinel-brand
description: Sentinel's brand system: naming, product lineup, colors, type, UI/UX rules and voice. Use when building or reviewing any UI, picking colors or fonts, naming a product or feature, or writing user-facing copy.
---

## Naming

- Every product is **Sentinel <Product>**: Sentinel Code, Sentinel Lift. Shorten to the product name only after the full name has appeared once.
- **Sentinel** alone means the whole ecosystem. **Nyx** is the character, never a product or the brand.
- Terms come from the `sentinel-glossary` skill.

## Lineup

| Product | Where | State |
|---|---|---|
| Sentinel Code | Desktop (Tauri) | Building, private beta first |
| Sentinel App | iOS (Expo), hosts products as Tabs | Not started |
| Life Dashboard | Tab in the Sentinel App | Planned |
| Lift, Capture, Study, CRM, Terminal | Future products | Coming soon |

## Plans

One plan per Sentinel Account covers every product. Each plan includes the one below it, so nobody pays twice.

| Plan | Price | What it adds | Sold through |
|---|---|---|---|
| Free | $0 | Ads in the phone products (Talos, Peppers); Sentinel Code Free (1 project, up to 3 agents) | n/a |
| Sentinel Plus | $4.99/mo or $23.99/yr | No ads and premium features in every phone product | Apple in-app purchase in each iOS app (no link-out) |
| Sentinel Pro | $14.99/mo (founder $10) | Sentinel Code Pro (agent grid, Dashboard mode, history) and Nyx, plus everything in Plus | Stripe |
| Sentinel Teams | $25/seat/mo (founder $18) | Pro for every seat | Stripe |

- No ads in Sentinel Code, ever. Ads run only in the phone products, and only for Free. Non-personalized ads are fine (Graham, 2026-12-21).
- Copy says "Sentinel Plus", never "remove ads" or a product-specific upgrade name.
- Products check the plan through `rpc('my_plan')` on the shared Supabase project, plus the RevenueCat entitlement `plus` on iPhone.

## Color

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0a0a0b` | page background (near-black) |
| `--panel` | `#111113` | raised surfaces |
| `--line` | `#232327` | 1px borders |
| `--fg` | `#ececee` | primary text |
| `--muted` | `#8b8b93` | secondary text |
| `--nyx` | `#f71c68` | the one brand accent: Nyx, active and focus states, primary emphasis |
| `--nyx-mint` | `#89e8b2` | Nyx's eyes and success moments only |

`#f71c68` is the only accent. One magenta-red element per view draws the eye; a second dilutes it. Status colors (ok, warn, error) stay muted and visibly different from `--nyx`. Code reads tokens from the shared tokens package and never uses raw hex.

## Logo

The **planet**: a 3D sphere of white points with uneven spacing (close on the land, spread over the oceans), joined by fine lines, with a thin dotted ring and a `#f71c68` moon (Graham, 2026-12-13; replaces the Lens). One logo for Sentinel and every product. Files, detail levels and usage rules live in `brand/logo/` at the root of this repo ([README](../../brand/logo/README.md)): full, icon and small marks, wordmark, app icon, favicon, PNGs, and the generator.

- The moon is the view's one `--nyx` accent. Points and lines are `--fg` on dark, `--bg` on light.
- Pick the detail level by size: full at 200 px and up, icon from 40 to 200 px (and the app icon), small under 40 px.
- The soft halos on some points are the one exception to the flat rule. UI stays flat.
- Products use the wordmark plus the product name in `--muted` ("Sentinel Code"). Don't make per-product logos.
- Repos copy the files they need from `brand/logo/` and note the sentinel-core commit they came from.

## Type

Open decision: Inter + JetBrains Mono (shipped in Sentinel Code) or Geist + Geist Mono (waitlist mockup). Until it's settled, use whatever the repo already ships and flag the choice in review.

## UI/UX rules

- Dark by default, calm and dense, like Linear or Vercel.
- 1px borders define structure. Corners are 4–6px.
- Flat surfaces: no drop shadows, no gradients, no blurred blobs.
- Motion is small and quick (120–200ms), and stops under `prefers-reduced-motion`.
- Mono type for data, labels, commands and numbers. Sans for everything else.
- Every screen works at phone width with a 16px gutter.

## Voice

Plain, short and confident. Lead with what the user gets. Concrete numbers over adjectives ("62% of your 5h window", not "powerful insights"). Sentence case everywhere. Nyx has her own voice: see `nyx-persona`.
