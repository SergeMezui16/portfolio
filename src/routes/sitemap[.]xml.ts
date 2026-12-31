import { createFileRoute } from "@tanstack/react-router";
import { renderSitemap, type SitemapEntry } from "#/kernel/seo";
import { publishedArticles } from "#/modules/blog";

/**
 * The sitemap. It is built from the same catalogue the blog renders from, so
 * a post cannot be visible on the site and missing here.
 */
export const Route = createFileRoute("/sitemap.xml")({
	server: {
		handlers: {
			GET: () => {
				const articles = publishedArticles();
				const entries: SitemapEntry[] = [
					{ path: "/" },
					{ path: "/blog", lastModified: articles[0]?.date },
					...articles.map((article) => ({
						path: `/blog/${article.slug}`,
						lastModified: article.date,
						locales: article.locales,
					})),
				];

				return new Response(renderSitemap(entries), {
					headers: {
						"content-type": "application/xml; charset=utf-8",
						"cache-control": "public, max-age=3600",
					},
				});
			},
		},
	},
});
