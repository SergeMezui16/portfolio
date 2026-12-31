# sergemezui.dev

My portfolio and my blog. One page for the portfolio, a blog beside it, three
languages, no backend.

Live at **[sergemezui.dev](https://sergemezui.dev)**.

The first version was Next.js on Vercel and is tagged [`v0.9`](https://github.com/SergeMezui16/portfolio/releases/tag/v0.9).
What you are reading is the rewrite.

## What it is

- A TanStack Start application, built by Vite and served by Nitro.
- English, French and Mandarin, sharing one route tree. The default language
  carries no prefix: `/blog`, not `/en/blog`, because those URLs are indexed.
- Ten articles, each written in all three languages. Six of them are about one
  of my projects: what it does, what it cost and where it stopped.
- No database and no API. Articles are markdown files compiled at build time,
  so no parser and no syntax highlighter is ever sent to a browser.
- A sitemap, a feed per language, JSON-LD and per-page metadata, all generated
  from the same list of posts.

## Stack

| Concern | Choice |
|---|---|
| Framework | TanStack Start 1.147 (Vite 7, React 19, Nitro) |
| Router | TanStack Router, file-based |
| i18n | intlayer 7 |
| Styling | Tailwind CSS 4 |
| UI | Radix and shadcn/ui, vendored |
| Animation | motion |
| Lint and format | Biome 2 |
| Tests | Vitest 3 |

## Running it

```bash
pnpm install
pnpm dev
```

The dev server listens on port 3000.

One warning: **404s look broken in `pnpm dev`**. Nitro's dev middleware answers
"Cannot GET" rather than letting the app render its own page. The built server
is correct, so check a 404 against a build.

```bash
pnpm build && node .output/server/index.mjs
```

### Commands

```bash
pnpm dev        # dev server on :3000
pnpm verify     # check + typecheck + test + build, run this before pushing
pnpm check:fix  # Biome, with fixes
pnpm test       # Vitest
pnpm build      # production build into .output/
pnpm resume     # re-render the three CV PDFs into public/resume/
```

## Layout

```
content/blog/       articles, <slug>.<locale>.md
vite/markdown.ts    build-time markdown to data
tools/resume/       the CV generator
src/
├── kernel/         cross-cutting: config, i18n, seo, shell, theme
├── components/     shared presentational pieces
├── modules/        one folder per area: home, blog, resume
├── contents/       intlayer dictionaries
└── routes/         thin: validate, load, set metadata, mount a screen
```

A module owns its logic in `model.ts`, says what the rest of the app may use in
`index.ts`, and keeps its screens in `screens/`. A route contains no markup.
Imports go through `#/`, declared in `package.json` and `tsconfig.json`.

## Writing a post

One file per language, same slug:

```
content/blog/my-post.en.md
content/blog/my-post.fr.md
content/blog/my-post.zh.md
```

```yaml
---
title: "The title"
date: 2026-11-18     # a future date keeps the post unpublished
excerpt: "One sentence. The list and the feed both use it."
tags: [tanstack, react]
locale: en
draft: false
---
```

Quote a title or an excerpt that contains a colon. The frontmatter is YAML and
an unquoted value with `: ` in it parses as a mapping, which fails the build.
French spaces its colon, so `question : la` trips on this too.

A reader gets their own language when the article exists in it, and the English
one otherwise, with a notice on the page saying so.

## The resume

The three PDFs in `public/resume/` are generated, not uploaded. The text is
`tools/resume/content.json`, the layout is `tools/resume/build.mjs`, and
`pnpm resume` prints each language through headless Chrome. Fonts come from the
system: Lato for the Latin text, Noto Sans CJK SC for the Han.

## Deployment

The site ships as a container. `vite build` writes a self-contained `.output/`
with its own `node_modules` bundled in, so the image is a Node runtime and that
directory: 278 MB, running as an unprivileged user, writing nothing.

```bash
docker build -t portfolio .
docker compose -f docker-compose.yml -f docker-compose.local.yml up --build
```

`docker-compose.yml` is what [Dokploy](https://dokploy.com) deploys. It
publishes no port on purpose: Dokploy's Domains tab writes the Traefik labels
and routes to the service on port 3000, and a published port would sit on the
host next to Traefik instead of behind it, so no certificate would be issued.
`docker-compose.local.yml` is the override for a laptop, which publishes the
port and drops the Traefik network.

No build-time environment variable is needed. Both entries in `src/env.ts` are
optional and `SITE_URL` is a constant in `src/kernel/config/site.ts`.

## Conventions

[`CLAUDE.md`](./CLAUDE.md) holds the rules this codebase is held to: the
breakpoints, why colours come from tokens, what `backdrop-filter` does to a
fixed descendant, how an article is written. Read it before changing anything
here.

## Licence

No licence. The code is readable, the writing and the images are mine.
