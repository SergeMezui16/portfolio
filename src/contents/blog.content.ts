import type { Dictionary } from "intlayer";
import { t } from "intlayer";

const blogContent = {
	key: "blog",
	content: {
		title: t({ en: "Blog", fr: "Blog", zh: "博客" }),
		tagline: t({
			en: "Notes on building for the web. What I tried, what it cost, and what I kept.",
			fr: "Des notes sur le développement web. Ce que j'ai essayé, ce que ça a coûté, ce que j'ai gardé.",
			zh: "关于网页开发的一些记录：试过什么，代价是什么，最后留下了什么。",
		}),
		empty: t({
			en: "Nothing published yet. Come back soon.",
			fr: "Rien de publié pour le moment. Revenez bientôt.",
			zh: "还没有文章，过些天再来看看。",
		}),
		emptyForTag: t({
			en: "No post carries this tag.",
			fr: "Aucun article ne porte ce tag.",
			zh: "没有文章带这个标签。",
		}),
		readMore: t({ en: "Read", fr: "Lire", zh: "阅读" }),
		readingTime: t({ en: "min read", fr: "min de lecture", zh: "分钟阅读" }),
		allTags: t({ en: "All", fr: "Tous", zh: "全部" }),
		filterLabel: t({ en: "Filter by tag", fr: "Filtrer par tag", zh: "按标签筛选" }),
		back: t({ en: "Back to the blog", fr: "Retour au blog", zh: "返回博客" }),
		tableOfContents: t({ en: "On this page", fr: "Sur cette page", zh: "本页目录" }),
		related: t({ en: "Keep reading", fr: "À lire ensuite", zh: "继续阅读" }),
		untranslated: t({
			en: "This post has not been translated yet. You are reading the English version.",
			fr: "Cet article n'est pas encore traduit. Vous lisez la version anglaise.",
			zh: "这篇文章还没有中文版，你看到的是英文原文。",
		}),
		feed: t({ en: "RSS feed", fr: "Flux RSS", zh: "RSS 订阅" }),
		/*
		 * What a tag is called on screen. The frontmatter keeps the slug, which
		 * is what the URL carries; this is only the label. A tag with no entry
		 * here falls back to its slug, so a new article never breaks the list.
		 */
		tags: {
			ai: t({ en: "AI", fr: "IA", zh: "AI" }),
			api: t({ en: "API", fr: "API", zh: "API" }),
			architecture: t({ en: "Architecture", fr: "Architecture", zh: "架构" }),
			auth: t({ en: "Authentication", fr: "Authentification", zh: "身份认证" }),
			caddy: t({ en: "Caddy", fr: "Caddy", zh: "Caddy" }),
			devops: t({ en: "DevOps", fr: "DevOps", zh: "运维" }),
			docker: t({ en: "Docker", fr: "Docker", zh: "Docker" }),
			i18n: t({ en: "i18n", fr: "i18n", zh: "国际化" }),
			payment: t({ en: "Payment", fr: "Paiement", zh: "支付" }),
			performance: t({ en: "Performance", fr: "Performance", zh: "性能" }),
			php: t({ en: "PHP", fr: "PHP", zh: "PHP" }),
			react: t({ en: "React", fr: "React", zh: "React" }),
			symfony: t({ en: "Symfony", fr: "Symfony", zh: "Symfony" }),
			tanstack: t({ en: "TanStack", fr: "TanStack", zh: "TanStack" }),
			typescript: t({ en: "TypeScript", fr: "TypeScript", zh: "TypeScript" }),
		},
		meta: {
			title: t({
				en: "Blog · Serge Mezui",
				fr: "Blog · Serge Mezui",
				zh: "博客 · Serge Mezui",
			}),
			description: t({
				en: "Articles on React, TanStack, PHP and the trade-offs behind the architectures I build.",
				fr: "Articles sur React, TanStack, PHP et les arbitrages derrière les architectures que je construis.",
				zh: "关于 React、TanStack、PHP，以及我在架构里做过的取舍。",
			}),
		},
	},
} satisfies Dictionary;

export default blogContent;
