---
title: 'HTTP caching — a primer'
description: 'Browser cache, `Cache-Control`, and ETags: enough vocabulary to read response headers without guessing.'
pubDate: 'Dec 05 2025'
heroImage: '../../assets/blog-placeholder-3.jpg'
tags: ['web']
---

Caching is how we avoid repeating work when a response is still valid. For static assets and many API responses, the right headers can shave entire round trips off repeat visits — but wrong assumptions about **freshness** cause stale UI and hard-to-reproduce bugs.

## Layers you interact with

- **Browser cache** — Persists (within policy) across navigations on the same origin.
- **Shared caches (CDNs, corporate proxies)** — Honor caching headers on behalf of many clients.
- **Origin** — Still sets the policy; caches do not invent permission to store responses.

## Headers worth memorizing

| Header | Rough meaning |
| --- | --- |
| `Cache-Control: max-age=3600` | Fresh for 3600 seconds without revalidating |
| `Cache-Control: no-store` | Do not persist this response |
| `Cache-Control: no-cache` | May store, but must revalidate before reuse |
| `ETag` + `If-None-Match` | Conditional GET; `304 Not Modified` if unchanged |
| `Last-Modified` + `If-Modified-Since` | Older revalidation mechanism; still common |

**`max-age`** is usually easier to reason about than parsing dates in `Expires`.

## A mistake I have made

Treating **`no-cache`** as “do not cache.” It usually means **revalidate every time**, which can still be fast with a `304`. For truly private or sensitive payloads, **`no-store`** is the stricter choice.

## Placeholder note

I will follow this up with a small Astro/static-host experiment: same asset with different `Cache-Control` values and what Chrome’s Network panel shows on first vs. repeat load.