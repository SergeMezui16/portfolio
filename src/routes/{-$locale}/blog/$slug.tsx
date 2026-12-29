import { createFileRoute, notFound } from "@tanstack/react-router";
import { resolveLocale } from "#/kernel/i18n";
import { pageMeta } from "#/kernel/seo";
import { findPost, PostDetailScreen, suggestionsFor, tableOfContents } from "#/modules/blog";

export const Route = createFileRoute("/{-$locale}/blog/$slug")({
	loader: ({ params }) => {
		const locale = resolveLocale(params.locale);
		const post = findPost(params.slug, locale);
		if (!post) throw notFound();

		return {
			locale,
			post,
			toc: tableOfContents(post.headings),
			related: suggestionsFor(post, locale),
			// The reader asked for a language this post does not have. The page
			// says so rather than pretending the English text is a translation.
			untranslated: post.locale !== locale,
		};
	},
	head: ({ params, loaderData }) => {
		if (!loaderData) return {};
		const { post } = loaderData;
		return pageMeta({
			title: `${post.title} — Serge Mezui`,
			description: post.excerpt,
			locale: resolveLocale(params.locale),
			path: `/blog/${post.slug}`,
			type: "article",
			publishedAt: post.date,
			tags: post.tags,
		});
	},
	component: PostDetailScreen,
});
