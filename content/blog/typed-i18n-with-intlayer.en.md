---
title: Translations That the Compiler Checks
date: 2026-10-02
excerpt: A renamed translation key should break the build, not show up as literal text on a page nobody has opened in a month. How intlayer and an optional route segment gave this site its languages.
tags: [i18n, react, typescript]
locale: en
---

Every i18n library I had used before shared one failure mode. You rename a key, the type checker says nothing, and three weeks later a visitor reads `nav.contct` on a page you have not opened since.

That is the problem I wanted solved before anything else on this site.

## Dictionaries are source files

With intlayer a dictionary is a TypeScript module that satisfies a type. No JSON, no key path written as a string, no code generation step to forget:

```ts
import { type Dictionary, t } from "intlayer";

const blogContent = {
	key: "blog",
	content: {
		title: t({ en: "Blog", fr: "Blog" }),
		readingTime: t({
			en: "min read",
			fr: "min de lecture",
		}),
	},
} satisfies Dictionary;

export default blogContent;
```

A component reads it through a hook, and the shape that comes back is inferred from the file above:

```tsx
const content = useIntlayer("blog");
// content.title is an IntlayerNode, not `any`, not `string | undefined`
```

Rename `readingTime` and every call site turns red.

### The part that takes getting used to

`useIntlayer` returns `IntlayerNode`, not `string`. It renders fine inside JSX. Passing it to something that expects a string, a `title` attribute or an `aria-label`, needs an explicit `.value`. I spent an hour not understanding why before accepting that this is what it costs for the node to carry its own editing metadata.

Watch for it when you build an array of plain data out of dictionary entries. That is where it bites, and the error message points at the array, not at the hook.

## One route tree, several languages

The second half of the problem is the URL. I wanted `/blog` for English and `/fr/blog` for French, not `/en/blog`: the English URLs were already indexed, and breaking them to make the set look symmetrical buys nothing.

TanStack Router's optional path segment does that:

```
src/routes/
└── {-$locale}/
    ├── route.tsx          layout, provides the locale
    ├── index.tsx          /        and /fr
    └── blog/
        ├── index.tsx      /blog    and /fr/blog
        └── $slug.tsx      /blog/x  and /fr/blog/x
```

The `{-$locale}` segment is present or absent, and the param is `string | undefined` either way. One function turns that into something the rest of the application can rely on:

```ts
export function resolveLocale(param: string | undefined): Locale {
	return isLocale(param) ? param : DEFAULT_LOCALE;
}
```

Three lines, and no route handler has to think about it again.

One trap comes with the optional segment. If nothing checks the value, `/anything` matches it and the home page is served under an endless supply of URLs. The layout route throws a 404 before the loader runs:

```ts
beforeLoad: ({ params }) => {
	if (params.locale !== undefined && !isLocale(params.locale)) throw notFound();
},
```

## What I would tell myself at the start

Keep the locale list in one place and write a test that fails when it drifts. Mine is a plain array next to `resolveLocale`, with no intlayer import, so it runs in the sitemap handler and in a unit test without dragging the i18n runtime along:

```ts
it("says what intlayer.config.ts says", () => {
	expect([...LOCALES]).toEqual(intlayerConfig.internationalization?.locales);
});
```

Four lines. It is the one that will fail the day I add a language to the config and forget the six other places that have to follow.
