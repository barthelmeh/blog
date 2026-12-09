# Generative graphics (local package)

Each published blog post gets a **deterministic terrain** derived from its slug (the markdown filename stem, e.g. `hash-maps-at-a-glance`). The art code lives in a **separate git repository** on your machine; this repo links it as a local npm dependency.

## Repository layout on disk

```text
personal-projects/
  blog/                    ← this repo
  generative-graphics/     ← sibling repo (own version control)
```

Both folders must exist as siblings. Cloning only `blog` without `generative-graphics` next to it will break `pnpm install`.

## npm link

In [package.json](../package.json):

```json
"generative-graphics": "file:../generative-graphics"
```

After `pnpm install`, Node resolves two entry points from that package:

| Import | Runs in | Purpose |
|--------|---------|---------|
| `generative-graphics/build` | Node (Astro hooks) | Fetch DEM, write `meta.json`, `heights.bin`, `height-map.png` |
| `generative-graphics/viewer` | Browser (post pages) | WebGL stipple viewer using the prebuilt binaries |

The blog also depends on `three` (peer of the viewer).

## Build-time assets

Terrain files are written to `public/terrain/<slug>/` and are **gitignored**. They are created automatically when you run `pnpm dev` or `pnpm build` (see [terrain-pregen integration](../src/integrations/terrain-pregen.ts)).

| File | Used where |
|------|------------|
| `height-map.png` | Home page card (under the date); fallback on post pages |
| `meta.json` + `heights.bin` | 3D stipple in the post margin (desktop, motion allowed) |

Generation needs **network** access (Mapzen Terrarium tiles). Production CI must allow outbound HTTPS for new or missing slugs.

Slug selection mirrors [`getPosts()`](../src/lib/posts.ts): [`terrain-pregen.ts`](../src/lib/terrain-pregen.ts) scans `src/content/blog/` and skips `draft: true` on production builds; drafts are included when `pnpm dev` starts.

## Where it appears in the UI

- **Home** ([index.astro](../src/pages/index.astro)): small greyscale heat map under each card date.
- **Post** ([Post.astro](../src/layouts/Post.astro)): interactive stipple in the left margin (after Date / reading time / topic, before Contents). Stipple colors use package defaults in `generative-graphics/viewer`. Static PNG fallback on narrow viewports or `prefers-reduced-motion: reduce`.

## Working on generative-graphics alone

```bash
cd ../generative-graphics
pnpm install
pnpm heightmap -- --slug hash-maps-at-a-glance
pnpm preview-terrain -- --slug hash-maps-at-a-glance
pnpm serve
```

See `PLAN.md` in the generative-graphics repo for catalog maintenance (`fetch:nz-land`, `build:land-tiles`).

## Viewer behaviour (generative-graphics)

Stipple colours and slow orbit live in `generative-graphics/viewer` (`DEFAULT_STIPPLE`, `autoRotate` on by default). The blog does not pass colour overrides.

After editing the sibling package, restart `pnpm dev` or hard-refresh the post page if stipple colours do not update (Vite caches dependencies). On viewports under 800px or with `prefers-reduced-motion`, the margin shows the greyscale `height-map.png` instead of WebGL — that image can look darker than the stipple viewer.

## Changing the link later

- **Monorepo:** move `generative-graphics` into `packages/` and switch the dependency to `workspace:*`.
- **Published package:** replace `file:../…` with a version range (only if you publish it).

The Astro integration and UI paths (`/terrain/<slug>/…`) stay the same.
