# Blog

Personal engineering notes. Posts are Markdown files in `src/content/blog/`.

```bash
pnpm install
pnpm dev
```

Per-post terrain files in `public/terrain/` are generated locally (`pnpm generate:terrain`) and committed. That command needs the [`generative-graphics`](../generative-graphics) sibling checkout. See [docs/generative-graphics.md](docs/generative-graphics.md). Cloudflare builds only verify that those files exist.

Set `draft: true` in a post's frontmatter to hide it from production. Drafts still show while `pnpm dev` is running.

Deployed to Cloudflare static pages through github integration.

### Typography

I spent a bit of time thinking about the look and feel and typography is something that I like playing with. I didn't want a basic Inter typeface with Jetbrains Mono for this blog, I wanted to play with it a bit more.
Recently I read Susanna Clarke's Piranesi and the last page of the book talks about the typeface she used - Perpetua. I wanted to follow a similar style and felt that Newsreader was a good choice. I also played with the in-text code snippets and the code blocks, and felt that Inconsolata was a great choice for in-text code snippets and read well with Newsreader, while IBM Plex Mono had that readability for the code while still having a bit more personality than Jetbrains Mono.
