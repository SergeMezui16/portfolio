---
title: What I Gave Up by Leaving Next.js
date: 2026-11-18
excerpt: I rewrote this site on TanStack Start with nothing broken in the Next.js version. Here is what that cost, item by item.
tags: [tanstack, react, architecture]
locale: en
---

The first version of this site was a Next.js App Router project on Vercel. It worked. Nothing was broken, nothing was slow, no deadline was pushing me. I rewrote it on TanStack Start anyway.

## What I wanted

Type-safe routing, end to end.

In the Next.js version every piece of information carried by the URL arrived as `string | null` and had to be re-validated by hand at the top of a component. The locale, the tag filter, the post slug. Three things to get wrong, and I got two of them wrong at least once.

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

`Route.useSearch()` returns `{ tag?: string }` and nothing else. The validation sits next to the declaration of what the URL means, which is the one place it cannot drift away from.

## What it cost

**Image optimisation.** `next/image` is good. Replacing it with `<img>` means I think about dimensions, `loading="lazy"` and format conversion myself. For a dozen screenshots that is one afternoon of work. On a content-heavy site it would be a real bill and I would weigh it differently.

**Deployment.** Next.js on Vercel is one `git push`. TanStack Start builds to a Nitro output, which can go anywhere, and "anywhere" is now a decision I have to make. That is the point of the move and it is not free. This repository still has no deployment target configured; Nitro falls back to a plain Node server.

**Server Components.** I use none here and I do not miss them on a site whose content is eight markdown files. On an application with a real data layer the arithmetic changes.

## What I did not expect

How much of it had been magic.

Fonts, for one. `next/font` was handling subsetting, preloading and the `font-display` policy. Writing the `@font-face` rules myself took twenty minutes, and I now know what the browser does with them.

The markdown pipeline is the other. The blog did not exist in the Next.js version. Here the articles compile at build time, in a Vite plugin:

```ts
export function markdown(options: { defaultLocale: string }): Plugin {
	return {
		name: "portfolio:markdown",
		enforce: "pre",
		async transform(_code, id) {
			if (!id.endsWith(".md")) return null;
			// frontmatter, marked, shiki, sanitize, all at build time
		},
	};
}
```

That file is 273 lines. No markdown parser ships to the browser, and the syntax highlighting costs the reader nothing. I would not have written it if a framework had offered me an `mdx` flag.

## Would I do it again

For this site, yes.

For a client project with a deadline, no. Next.js on Vercel is still the shortest path from an idea to a URL, and what I gave up is exactly what that path hands you.
