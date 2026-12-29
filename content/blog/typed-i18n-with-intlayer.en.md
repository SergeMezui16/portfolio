---
title: Translations That the Compiler Checks
date: 2026-10-02
excerpt: A missing translation key should be a build error, not a string that shows up in production. How intlayer and an optional route segment gave this site two languages without a single runtime surprise.
tags: [i18n, react, typescript]
locale: en
---

Every i18n library I had used before shared the same failure mode: you rename a key, the type checker says nothing, and three weeks later a visitor sees `nav.contct` rendered as literal text on a page you have not opened since.

That is the problem I wanted solved before anything else on this site.

## Dictionaries as source files

With intlayer, a dictionary is a TypeScript module that satisfies a type. There is no JSON, no key path written as a string, no code generation step you can forget to run:

```ts
import { type Dictionary, t } from "intlayer";

const blogContent = {
	key: "blog",
	content: {
		title: t({ en: "Blog", fr: "Blog" }),
		readingTime: t({
			en: "{{minutes}} min read",
			fr: "{{minutes}} min de lecture",
		}),
	},
} satisfies Dictionary;

export default blogContent;
```

A component reads it through a hook, and the shape of what comes back is inferred from the file above:

```tsx
const content = useIntlayer("blog");
// content.title is an IntlayerNode, not `any`, not `string | undefined`
```

Rename `readingTime` and every call site turns red. That is the whole feature, and it is the one that matters.

### The part that takes getting used to

`useIntlayer` returns `IntlayerNode`, not `string`. It renders fine inside JSX, but passing it to something expecting a string — a `title` attribute, an `aria-label` — needs an explicit conversion. I spent an hour confused about this before accepting that it is the price of the node carrying its own editing metadata.

## One route tree, two languages

The second half of the problem is the URL. I wanted `/blog` for English and `/fr/blog` for French — not `/en/blog`, because the English URLs were already indexed and breaking them for symmetry would be vanity.

TanStack Router's optional path segment does exactly that:

```
src/routes/
└── {-$locale}/
    ├── route.tsx          layout, provides the locale
    ├── index.tsx          /        and /fr
    └── blog/
        ├── index.tsx      /blog    and /fr/blog
        └── $slug.tsx      /blog/x  and /fr/blog/x
```

The `{-$locale}` segment is present or absent, and the param is `string | undefined` in both cases. One function turns that into something the rest of the app can rely on:

```ts
export function resolveLocale(param: string | undefined): Locale {
	return isLocale(param) ? param : DEFAULT_LOCALE;
}
```

Six lines, five tests, and no route handler anywhere in the codebase has to think about it again.

## What I would tell myself at the start

Keep the locale list in exactly one place and write a test that fails when it drifts. Mine lives as a plain array next to `resolveLocale`, deliberately free of any intlayer import so it can run in a sitemap handler and in a unit test without dragging the i18n runtime along:

```ts
it("says what intlayer.config.ts says", () => {
	expect([...LOCALES]).toEqual(intlayerConfig.internationalization?.locales);
});
```

It is a silly little test. It is also the one that will catch the day I add Mandarin to the config and forget the other six places.
