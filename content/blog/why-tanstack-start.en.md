---
title: What I Gave Up by Leaving Next.js
date: 2026-11-18
excerpt: Migrating this portfolio to TanStack Start was less about speed than about knowing what the framework was doing for me. Here is the honest ledger.
tags: [tanstack, react, architecture]
locale: en
---

The first version of this site was a Next.js App Router project on Vercel. It worked. Nothing was broken, nothing was slow, and no deadline was pushing me. I rewrote it on TanStack Start anyway, and the interesting part of that decision is not the part the benchmarks measure.

## The thing I actually wanted

Type-safe routing, end to end. In the Next.js version, every piece of information carried by the URL arrived as `string | null` and had to be re-validated by hand at the top of a component. The locale, the tag filter, the post slug — each one was a small act of faith.

TanStack Router makes the route the source of truth:

```ts
export const Route = createFileRoute("/{-$locale}/blog/")({
	validateSearch: z.object({
		tag: z.string().optional().catch(undefined),
	}),
	loader: ({ params }) => listPosts(resolveLocale(params.locale)),
	component: PostListScreen,
});
```

`Route.useSearch()` now returns `{ tag?: string }` and nothing else. The validation lives next to the declaration of what the URL means, which is the only place it cannot drift away from.

## What I gave up, in order of how much it hurt

### Image optimisation

`next/image` is genuinely good, and replacing it with `<img>` means I now think about dimensions, `loading="lazy"` and format conversion myself. For a portfolio with a dozen screenshots this is an afternoon of work, once. For a content-heavy site it would be a real cost, and I would weigh it differently.

### The deployment story

Next.js on Vercel is one `git push`. TanStack Start builds to a Nitro output, which can go anywhere — and "anywhere" is a decision you have to make rather than one that was made for you. That freedom is the point, but it is not free.

### Server Components

I use none here, and I do not miss them on a site whose content is four markdown files. On an application with a real data layer, the calculus changes.

## What I got that I did not expect

The honest surprise was how much the migration taught me about what had been magic before. Fonts, for instance: `next/font` was handling subsetting, preloading and the `font-display` policy. Writing those `@font-face` rules myself took twenty minutes and I now know exactly what the browser does with them.

Same for the markdown pipeline. In the Next.js version the blog did not exist yet; when I built it here, I made the articles compile at build time, through a small Vite plugin:

```ts
export function markdown(options: { defaultLocale: string }): Plugin {
	return {
		name: "portfolio:markdown",
		enforce: "pre",
		async transform(_code, id) {
			if (!id.endsWith(".md")) return null;
			// frontmatter, marked, shiki, sanitize — all at build time
		},
	};
}
```

Fifty lines, no markdown parser in the client bundle, and syntax highlighting that costs the reader nothing. I would not have written that if a framework had offered me an `mdx` flag.

## Would I do it again

For this site, yes. For a client project with a deadline, almost certainly not — Next.js on Vercel is still the shortest path from an idea to a URL, and the things I gave up are exactly the things that path gives you.

The rewrite was worth it because I wanted to understand the machinery, not because the machinery was in my way.
