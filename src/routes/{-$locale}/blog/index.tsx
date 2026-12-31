import { createFileRoute } from "@tanstack/react-router";
import { getIntlayer } from "intlayer";
import { z } from "zod";
import { localePath, resolveLocale } from "#/kernel/i18n";
import { pageMeta } from "#/kernel/seo";
import { listPosts, listTags, PostListScreen } from "#/modules/blog";

export const Route = createFileRoute("/{-$locale}/blog/")({
	// The filter lives in the URL, so a narrowed list is a link. `catch` keeps
	// a hand-typed query string from throwing the reader into an error page.
	validateSearch: z.object({
		tag: z.string().optional().catch(undefined),
	}),
	loaderDeps: ({ search }) => ({ tag: search.tag }),
	loader: ({ params, deps }) => {
		const locale = resolveLocale(params.locale);
		return {
			locale,
			posts: listPosts(locale, deps.tag),
			tags: listTags(locale),
			feedUrl: localePath(locale, "/rss.xml"),
		};
	},
	head: ({ params }) => {
		const locale = resolveLocale(params.locale);
		const { meta } = getIntlayer("blog", locale);
		return pageMeta({
			title: String(meta.title),
			description: String(meta.description),
			locale,
			path: "/blog",
		});
	},
	component: PostListScreen,
});
