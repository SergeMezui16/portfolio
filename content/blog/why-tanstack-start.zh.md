---
title: 离开 Next.js，我放弃了什么
date: 2026-11-18
excerpt: Next.js 那一版什么毛病都没有，我还是用 TanStack Start 把这个站点重写了一遍。下面是这件事的代价，一项一项地说。
tags: [tanstack, react, architecture]
locale: zh
---

这个站点的第一版是一个跑在 Vercel 上的 Next.js App Router 项目。它能用。没有东西是坏的，没有东西慢，也没有谁在催我。我还是用 TanStack Start 重写了它。

## 我要的是什么

从头到尾类型安全的路由。

在 Next.js 那一版里，URL 携带的每一条信息到手时都是 `string | null`，都得在组件顶部重新手工校验一遍。语言、标签筛选、文章 slug。三个会出错的地方，其中两个我至少错过一次。

TanStack Router 把路由本身变成唯一的事实来源：

```ts
export const Route = createFileRoute("/{-$locale}/blog/")({
	validateSearch: z.object({
		tag: z.string().optional().catch(undefined),
	}),
	loader: ({ params }) => listPosts(resolveLocale(params.locale)),
	component: PostListScreen,
});
```

`Route.useSearch()` 返回的就是 `{ tag?: string }`，别的什么都没有。校验写在“这个 URL 是什么意思”的声明旁边，那是唯一一个它跑不掉的位置。

## 代价

**图片优化。** `next/image` 做得不错。换成 `<img>` 意味着尺寸、`loading="lazy"` 和格式转换都得我自己想。十来张截图，这是一个下午的工作量。换成一个内容量很大的站点，这就是一笔真金白银的账，我会算得不一样。

**部署。** Next.js 加 Vercel 就是一次 `git push`。TanStack Start 构建出来的是 Nitro 产物，放哪里都行，而“哪里”现在成了一个我得自己做的决定。这正是搬家的目的，它也不是免费的。这个仓库到现在还没有配置部署目标，Nitro 退回到一个普通的 Node 服务器。

**服务端组件。** 这里我一个都没用。一个内容只有八个 markdown 文件的站点，我也不想念它们。换成一个有真实数据层的应用，这笔账要重算。

## 我没想到的

有多少东西原本是魔法。

字体是一个。`next/font` 一直在替我处理子集化、预加载和 `font-display` 策略。自己写 `@font-face` 规则花了二十分钟，现在我知道浏览器拿它们在做什么。

markdown 流水线是另一个。Next.js 那一版里根本没有博客。在这里，文章在构建时就编译完了，在一个 Vite 插件里：

```ts
export function markdown(options: { defaultLocale: string }): Plugin {
	return {
		name: "portfolio:markdown",
		enforce: "pre",
		async transform(_code, id) {
			if (!id.endsWith(".md")) return null;
			// frontmatter、marked、shiki、sanitize，全在构建时
		},
	};
}
```

那个文件有 273 行。没有 markdown 解析器会发到浏览器，语法高亮也不花读者一分钱。要是有哪个框架递给我一个 `mdx` 开关，我是不会写它的。

## 我还会再做一次吗

对这个站点，会。

对一个有交付日期的客户项目，不会。从一个想法到一个 URL，Next.js 加 Vercel 仍然是最短的那条路，而我放弃掉的，恰好就是这条路塞给你的东西。
