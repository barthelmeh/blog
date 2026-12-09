# Project Vision & Context

## Overview

This project is a personal engineering blog and public learning journal focused on becoming a better software engineer.

The goal is to document my journey as an early-career software engineer, sharing the concepts I'm learning, the projects I'm building, the technical challenges I encounter, and my broader experiences navigating the early stages of an engineering career.

This is not intended to be a traditional tutorial website, a generic programming blog, or a platform where an established expert teaches others. Instead, it should reflect the perspective of someone actively learning, experimenting and working towards becoming a genuinely strong engineer.

The central idea is **learning in public**.

## Motivation

There is an enormous amount to learn in software engineering, particularly beyond the fundamentals covered in a university degree or encountered in everyday professional work.

It can be difficult to know what to focus on, how to develop deeper technical understanding, and how to avoid feeling like you're falling behind your peers.

I want to create something that helps address this.

The project serves two purposes:

1. **Personal development:** Encourage consistent learning, experimentation and deeper technical understanding by documenting what I discover.
2. **Helping others:** Share useful explanations, experiences and insights with other early-career developers who may be experiencing similar challenges.

Writing about something forces me to understand it properly. By explaining concepts in my own words, documenting implementations and reflecting on mistakes, I hope to reinforce my own learning while creating something useful for others.

## Target Audience

The primary audience is early-career software engineers, graduate developers, computer science graduates and self-taught programmers.

In particular, people who:

- Have started working as software engineers but feel they have significant gaps in their technical knowledge.
- Want to move beyond simply knowing how to use frameworks and libraries.
- Are interested in understanding how software works under the hood.
- Want to develop stronger computer science and engineering fundamentals.
- Feel overwhelmed by the sheer amount of knowledge available and aren't always sure what to learn next.
- Want to become more capable, independent and well-rounded engineers.

The content should be approachable to people who are still learning, without sacrificing technical depth.

## Content Areas

The blog should cover several interconnected areas.

### 1. Technical Deep Dives

Exploring concepts in computer science and software engineering, particularly those that help develop a deeper understanding of how systems work.

Potential topics include:

- Networking, TCP/IP and network protocols.
- Operating systems and computer architecture.
- Data structures and algorithms in practice.
- Language internals and runtime behavior.

### 2. Project Notes

Build logs, design decisions, and retrospectives on personal projects (including this site).

### 3. Career and Craft

Reflections on growing as an engineer: learning habits, code review, collaboration, and navigating early-career uncertainty.

---

# Astro AGENTS.md

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

`pnpm dev` runs `astro dev stop` first (via `predev`) so a leftover background server does not block the port. Use `pnpm dev` for a foreground server, or `astro dev --background` when you want it detached.

On first `dev` or `build`, the **terrain pregen** integration fetches elevation data for each post slug (network required). Output goes to `public/terrain/<slug>/` (gitignored).

## Generative graphics (sibling repo)

Terrain art is **not** vendored inside this repository. It comes from a separate checkout:

```text
personal-projects/
  blog/                    ← this repo
  generative-graphics/     ← sibling repo
```

- npm link: `"generative-graphics": "file:../generative-graphics"` in `package.json`.
- Full linking and asset pipeline: [docs/generative-graphics.md](docs/generative-graphics.md).

**Blog responsibilities:** Astro integration (`src/integrations/terrain-pregen.ts`), home-page heat map images, post-margin WebGL viewer (`src/components/TerrainMargin.astro`, `src/scripts/terrain-viewer.ts`), `three` dependency.

**generative-graphics responsibilities:** slug → NZ tile selection, Terrarium fetch, `buildTerrain`, stipple viewer implementation. Use that repo’s `pnpm heightmap` / preview scripts when iterating on shaders or catalog data.

Post slugs for terrain match `post.id` (markdown filename stem), same as `/blog/<id>/` URLs.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
