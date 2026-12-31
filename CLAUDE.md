# Portfolio — Serge Mezui

Personal site and blog. One page for the portfolio itself, a blog beside it,
three languages (EN/FR/ZH), no backend.

**The repository root is the application.** It is a TanStack Start app; there
is no `tanstack/` subfolder any more, and the Next.js version that is online
today lives on `master` and nowhere else. Work happens on `working`.

## Stack

| Concern | Choice |
|---|---|
| Framework | TanStack Start (Vite 7 + React 19, Nitro output) |
| Router | TanStack Router, file-based, `{-$locale}` optional segment |
| i18n | intlayer + react-intlayer |
| Styling | Tailwind CSS v4, `@tailwindcss/typography`, tw-animate-css |
| Animation | motion (framer-motion) |
| UI primitives | Radix + shadcn/ui, vendored in `src/components/ui/` |
| Lint / format | Biome — tabs, double quotes |
| Tests | Vitest (`vitest.config.ts`, separate from the app config) |

## Layout

```
content/blog/       articles, <slug>.<locale>.md
vite/markdown.ts    build-time markdown → data (marked + shiki + sanitize-html)
src/
├── kernel/         cross-cutting; nothing here is about one page
│   ├── config/     site URL, author, resume and social-image paths
│   ├── i18n/       locale vocabulary, LocalizedLink, navigation, switcher
│   ├── seo/        page metadata, JSON-LD, sitemap and feed renderers
│   ├── shell/      header, navbar, menu, footer, social bar, 404
│   └── theme/      theme provider and the light/dark control
├── components/     shared presentational pieces
│   ├── ui/         vendored shadcn, excluded from Biome, keep it that way
│   ├── flags/ icons/ social/   traced SVG, glyphs only
│   └── motion.tsx  MotionDiv / MotionSpan, the scroll reveal
├── modules/        one folder per area of the site
│   ├── home/       the six portfolio sections
│   ├── blog/       model.ts, catalog.ts, screens/, components/
│   └── resume/     the /cv redirect
├── contents/       intlayer dictionaries, one per key
└── routes/         thin: validate, load, set metadata, mount a screen
```

A module owns its domain logic in `model.ts` (pure, tested beside it), says
what the rest of the app may use in `index.ts`, and keeps its screens in
`screens/`. A route never contains markup.

Imports use `#/` (declared in `package.json` `imports` and `tsconfig.json`
`paths`), not `@/`.

## Routes

| Path | What it is |
|---|---|
| `/` · `/fr` · `/zh` | the portfolio, all sections |
| `/blog` · `/fr/blog` · `/zh/blog` | the list, filtered by `?tag=` |
| `/blog/$slug` | an article |
| `/cv` | 307 to the PDF for that language |
| `/rss.xml` · `/fr/rss.xml` | the feed, one per language |
| `/sitemap.xml` | every page in every language it exists in |
| anything else | 404, with the frame and the right language |

The default language has **no prefix**: `/blog`, not `/en/blog`. Those URLs are
already indexed. `src/kernel/i18n/locales.ts` is the single place that knows
this, and a test fails if its locale list drifts from `intlayer.config.ts`.

Adding a language touches seven places: `intlayer.config.ts`, `LOCALES`, every
dictionary in `src/contents/`, a flag in `src/components/flags/` plus its row in
`src/kernel/i18n/locale-flag.tsx`, the locale-keyed maps in
`src/kernel/config/site.ts`, and the three tests that count locales. Mandarin
has no social card of its own and falls back to the English one.

## Writing a post

Create `content/blog/<slug>.<locale>.md`, same slug, one file per language.
The ten articles exist in all three. Six of them are a project each, read
from its repository: what it does, what it cost, where it stopped. A reader
gets their own language when it exists and the English one otherwise, with a
notice on the page saying so.

A title or an excerpt holding `: ` has to be quoted. gray-matter parses the
frontmatter as YAML, and an unquoted scalar with a colon in it is a mapping
the build refuses. French spaces its colon, so `question : la` breaks too.

```yaml
---
title: ...
date: 2026-11-18     # a future date keeps the post unpublished
excerpt: ...         # the list and the feed both use this
tags: [tanstack, react]
locale: en
draft: false
---
```

Markdown is compiled by `vite/markdown.ts` **at build time**: frontmatter with
gray-matter, HTML with marked, highlighting with shiki (both themes at once,
as CSS variables), then sanitize-html. No markdown parser reaches the browser.

Two things there are Han-aware and have to stay that way. `slugify` keeps Han
characters instead of folding them away, or a Mandarin heading gets an empty
id and the summary links go nowhere. `readingTimeOf` counts Han characters on
their own at 350 a minute and drops Chinese punctuation, because splitting on
whitespace reports a thousand characters as a hundred words.

### How an article is written

Address someone who works, not someone who studies. Say what happened, in what
order, and what it cost. **No em dashes**, anywhere, including code comments.
No "moreover", no "in conclusion", no lists of three for decoration, no closing
aphorism. Sentences of uneven length, active voice, first person. Give real
numbers (lines, minutes, file counts) rather than adjectives. What earns a
paragraph is what is irreversible, what commits someone else, and what
surprised you.

## Interface conventions

- **Colours come from tokens.** No `bg-blue-500`, no `#328f97`, no hand-written
  `dark:` for a colour. If a screen needs one, a token is missing upstream.
  Every token is held in both themes.
- **Breakpoints are the project's own**: `tablet` 840, `laptop` 1024, `desktop`
  1280. Do not mix in Tailwind's `sm:`/`md:`/`lg:`; the two families do not sort
  together, and `laptop:grid-cols-3` loses to `md:grid-cols-2`.
- **One `h1` per page.** Home-page sections use `Section` and `SectionHeading`
  from `src/modules/home/components/section.tsx`, which render `h2`.
- **A link that looks like a button is `<Button asChild>`**, never a `<Button>`
  wrapped in a link.
- **Nothing lives in a hover-only state.** A phone has no hover, so content and
  links that only appear on hover do not exist there. Where hover is the way
  in on a desktop, decide per event from `pointerType`, or from
  `(hover: hover)` at the moment of the click. Never from a measured width:
  that is wrong on a touchscreen laptop and it changes after hydration.
- **`backdrop-filter` makes an element the containing block for every `fixed`
  descendant.** The header's blur is a layer inside it for that reason; put it
  back on the `<header>` and the open mobile menu covers the header strip
  instead of the screen.
- **The shell lives inside `relative z-10`** (`routes/{-$locale}/route.tsx`).
  A z-index inside it cannot rise above a sibling of that wrapper, which is
  where the social dock sits.
- `transition-all` is not written in a screen. Name the properties.
- Motion rules live in `src/styles.css`: the easing tokens are replaced rather
  than added, the press response targets `[data-slot='button']`, controls get a
  40 px floor under a coarse pointer, and reduced motion keeps the fade while
  dropping the travel. `src/components/motion.tsx` holds the scroll reveal.

## Commands

```bash
pnpm dev        # dev server on :3000
pnpm resume     # re-render the three CV PDFs into public/resume/
pnpm verify     # check + typecheck + test + build — run this before pushing
pnpm check:fix  # biome, with fixes
pnpm test
pnpm build
```

## Deployment

The site ships as a container. `vite build` writes a self-contained
`.output/` (its own `node_modules` bundled in), so the image is a Node
runtime and that directory: 278 MB, running as the unprivileged `node` user,
writing nothing.

```bash
docker build -t portfolio .
docker compose -f docker-compose.yml -f docker-compose.local.yml up --build
```

`docker-compose.yml` is what Dokploy deploys. It publishes no port on
purpose: Dokploy's Domains tab writes the Traefik labels and routes to the
`portfolio` service on 3000, and a published port would sit on the host next
to Traefik instead of behind it, so no certificate would ever be issued. The
`dokploy-network` is declared external because Traefik already lives on it.
`docker-compose.local.yml` is the laptop override, which publishes the port
and resets the network.

No build-time environment variable is needed. Both entries in `src/env.ts`
are optional, and `SITE_URL` is a constant in `src/kernel/config/site.ts`.
A cold clone builds: the intlayer and markdown plugins generate `.intlayer/`
and compile `content/blog/` during `vite build`, so neither is committed.

## The resume

The three PDFs in `public/resume/` are generated, not uploaded. The text is
`tools/resume/content.json`, the layout is `tools/resume/build.mjs`, and
`pnpm resume` prints each language through headless Chrome. They came out of
Google Slides before, which made a new phone number three manual exports and
a Mandarin version a layout nobody owned.

Fonts come from fontconfig: Lato for the Latin text, Noto Sans CJK SC for the
Han. Noto Sans CJK has no italic, so the Mandarin dates are set upright
rather than left to a slant the renderer invents.

`src/components/ui/` is excluded from Biome so `shadcn add --diff` keeps
working. It was reformatted once, when the whole repository moved to `#/`
imports; nothing has touched it since and nothing should.

## Known

- **404s look wrong in `pnpm dev`.** Nitro's dev middleware answers "Cannot
  GET" instead of letting the app render. The built server is correct — check
  a 404 with `pnpm build && node .output/server/index.mjs`.
- `SITE_URL` in `src/kernel/config/site.ts` is `sergemezui.dev`, while `.env`
  still carries `sergemezui.com`. The metadata, the sitemap and the feed all
  read the former.

## Not done

- `master` → `main` rename
- A `zh-opengraph.png`
- The Mandarin has not been read by a native speaker, articles and interface
  both
- Generated OG images per article
- Pagination on the blog list (fine under ~20 posts)
