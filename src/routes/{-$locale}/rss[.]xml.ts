import { createFileRoute } from "@tanstack/react-router";
import { getIntlayer } from "intlayer";
import { resolveLocale } from "#/kernel/i18n";
import { renderFeed } from "#/kernel/seo";
import { listPosts } from "#/modules/blog";

/** The feed, one per language: `/rss.xml` and `/fr/rss.xml`. */
export const Route = createFileRoute("/{-$locale}/rss.xml")({
	server: {
		handlers: {
			GET: ({ params }) => {
				const locale = resolveLocale(params.locale);
				const { meta } = getIntlayer("blog", locale);

				const xml = renderFeed({
					title: String(meta.title),
					description: String(meta.description),
					locale,
					items: listPosts(locale).map((post) => ({
						title: post.title,
						description: post.excerpt,
						path: `/blog/${post.slug}`,
						date: post.date,
						categories: post.tags,
					})),
				});

				return new Response(xml, {
					headers: {
						"content-type": "application/rss+xml; charset=utf-8",
						"cache-control": "public, max-age=3600",
					},
				});
			},
		},
	},
});
