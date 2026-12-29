import type { Dictionary } from "intlayer";
import { t } from "intlayer";

const blogContent = {
	key: "blog",
	content: {
		title: t({
			en: "Blog",
			fr: "Blog",
		}),
		tagline: t({
			en: "Notes on building for the web — what I tried, what it cost, and what I would do again.",
			fr: "Des notes sur le développement web — ce que j'ai essayé, ce que ça a coûté, et ce que je referais.",
		}),
		empty: t({
			en: "Nothing published yet. Come back soon.",
			fr: "Rien de publié pour le moment. Revenez bientôt.",
		}),
		emptyForTag: t({
			en: "No post carries this tag.",
			fr: "Aucun article ne porte ce tag.",
		}),
		readMore: t({
			en: "Read",
			fr: "Lire",
		}),
		readingTime: t({
			en: "min read",
			fr: "min de lecture",
		}),
		allTags: t({
			en: "All",
			fr: "Tous",
		}),
		filterLabel: t({
			en: "Filter by tag",
			fr: "Filtrer par tag",
		}),
		back: t({
			en: "Back to the blog",
			fr: "Retour au blog",
		}),
		tableOfContents: t({
			en: "On this page",
			fr: "Sur cette page",
		}),
		related: t({
			en: "Keep reading",
			fr: "À lire ensuite",
		}),
		untranslated: t({
			en: "This post has not been translated yet. You are reading the English version.",
			fr: "Cet article n'est pas encore traduit. Vous lisez la version anglaise.",
		}),
		feed: t({
			en: "RSS feed",
			fr: "Flux RSS",
		}),
		meta: {
			title: t({
				en: "Blog — Serge Mezui",
				fr: "Blog — Serge Mezui",
			}),
			description: t({
				en: "Articles on React, TanStack, PHP and the trade-offs behind the architectures I build.",
				fr: "Articles sur React, TanStack, PHP et les arbitrages derrière les architectures que je construis.",
			}),
		},
	},
} satisfies Dictionary;

export default blogContent;
