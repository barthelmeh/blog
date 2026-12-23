# Generative graphics

Each published blog post gets a **deterministic terrain** derived from its slug (the markdown filename stem, e.g. `hash-maps-at-a-glance`). Generation lives in a **separate git repository**. The blog stores the output under `public/terrain/<slug>/` and **commits** those files so Cloudflare Pages never needs the sibling repo.

## Repository layout on disk

```text
personal-projects/
  blog/                    ← this repo
  generative-graphics/     ← sibling repo (own version control)
```

The sibling is required only for `pnpm generate:terrain`. `pnpm install` and `pnpm build` do not import it.

## Committed assets

| File | Used where |
| --- | --- |
| `height-map.png` | Home page card; fallback on post pages |
| `meta.json` + `heights.bin` | 3D stipple in the post margin (desktop, motion allowed) |

After adding or renaming a post:

```bash
pnpm generate:terrain
git add public/terrain/<slug>
```

`pnpm generate:terrain --force` regenerates every slug. Generation fetches Mapzen Terrarium tiles (network required).

`pnpm build` runs `verify:terrain` first. That check is local filesystem only: every published post (`draft: true` skipped) must have the three files, `meta.slug` must match, and `heights.bin` must be `width * height * 4` bytes.

## Where it appears in the UI

- **Home** ([index.astro](../src/pages/index.astro)): small greyscale heat map under each card date.
- **Post** ([Post.astro](../src/layouts/Post.astro)): interactive stipple in the left margin (after Date / reading time / topic, before Contents). Implementation: [src/terrain/](../src/terrain/). On viewports under 800px or with `prefers-reduced-motion: reduce`, the margin shows `height-map.png` instead of WebGL.

## Working on generative-graphics alone

```bash
cd ../generative-graphics
pnpm install
pnpm heightmap -- --slug hash-maps-at-a-glance
pnpm preview-terrain -- --slug hash-maps-at-a-glance
pnpm serve
```

See `PLAN.md` in the generative-graphics repo for catalog maintenance (`fetch:nz-land`, `build:land-tiles`).
