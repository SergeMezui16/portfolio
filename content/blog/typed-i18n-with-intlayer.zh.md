---
title: 编译器会替你检查的翻译
date: 2026-10-02
excerpt: 改掉一个翻译键的名字，应该让构建失败，而不是变成一行字面文本，出现在一个月没人打开过的页面上。intlayer 和一个可选路由段是怎么给这个站点装上语言的。
tags: [i18n, react, typescript]
locale: zh
---

我以前用过的每一个 i18n 库都有同一种失效方式。你改掉一个键的名字，类型检查什么都不说，三个星期以后一个访客在一个你很久没打开过的页面上读到了 `nav.contct`。

这是我要在这个站点上比别的事情都先解决掉的问题。

## 词典就是源码

在 intlayer 里，一本词典是一个满足某个类型的 TypeScript 模块。没有 JSON，没有写成字符串的键路径，也没有一个会被忘掉的代码生成步骤：

```ts
import { type Dictionary, t } from "intlayer";

const blogContent = {
	key: "blog",
	content: {
		title: t({ en: "Blog", fr: "Blog", zh: "博客" }),
		readingTime: t({
			en: "min read",
			fr: "min de lecture",
			zh: "分钟阅读",
		}),
	},
} satisfies Dictionary;

export default blogContent;
```

组件通过一个 hook 读它，拿回来的形状是从上面那个文件推导出来的：

```tsx
const content = useIntlayer("blog");
// content.title 是一个 IntlayerNode，不是 any，也不是 string | undefined
```

把 `readingTime` 改个名，每一处调用都会变红。

### 需要习惯一下的地方

`useIntlayer` 返回的是 `IntlayerNode`，不是 `string`。放在 JSX 里渲染没问题。要把它交给一个期待字符串的地方，比如 `title` 属性或者 `aria-label`，就得显式写 `.value`。我有一个小时没想明白这是为什么，然后才接受：这是让节点自己带着编辑元数据要付的价钱。

拿词典条目去拼一个纯数据的数组时要留神。它就是在那里咬人的，而且报错信息指的是那个数组，不是那个 hook。

## 一棵路由树，几种语言

问题的另一半是 URL。我要的是英文走 `/blog`、法文走 `/fr/blog`，不是 `/en/blog`。英文那些 URL 已经被索引了，为了让这一组看起来对称就把它们弄坏，什么也换不来。

TanStack Router 的可选路径段能做到这件事：

```
src/routes/
└── {-$locale}/
    ├── route.tsx          布局，提供语言
    ├── index.tsx          /        和 /fr
    └── blog/
        ├── index.tsx      /blog    和 /fr/blog
        └── $slug.tsx      /blog/x  和 /fr/blog/x
```

`{-$locale}` 这一段要么在要么不在，两种情况下参数都是 `string | undefined`。一个函数就把它变成应用其余部分可以依赖的东西：

```ts
export function resolveLocale(param: string | undefined): Locale {
	return isLocale(param) ? param : DEFAULT_LOCALE;
}
```

三行，之后没有哪个路由处理器需要再想这件事。

可选段带来一个陷阱。如果没有东西检查这个值，`/随便什么` 都能匹配上，首页就会挂在数不清的 URL 下面。布局路由在 loader 跑起来之前就抛出 404：

```ts
beforeLoad: ({ params }) => {
	if (params.locale !== undefined && !isLocale(params.locale)) throw notFound();
},
```

## 一开始我会跟自己说什么

把语言清单放在一个地方，再写一个会在它走样时失败的测试。我的那份就是 `resolveLocale` 旁边一个普通数组，不 import intlayer，所以它在 sitemap 处理器里和在单元测试里都能跑，不用拖上整个 i18n 运行时：

```ts
it("says what intlayer.config.ts says", () => {
	expect([...LOCALES]).toEqual(intlayerConfig.internationalization?.locales);
});
```

四行。等我哪天往配置里加一门语言、又忘了另外六个得跟着改的地方，失败的就是它。这篇文章能有中文版，就是因为那天它失败了。
