import type { Locale } from "#/kernel/i18n";
import { articleJsonLd } from "#/kernel/seo";
import type { Post } from "../model";

/**
 * The structured description of the article, for the crawlers that read it.
 * The string is built from the post's own fields and serialised with
 * `JSON.stringify`, so nothing in it can close the script tag.
 */
export const PostJsonLd = ({ post, locale }: { post: Post; locale: Locale }) => (
	<script
		// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON.stringify output of our own content; a script element takes no children
		dangerouslySetInnerHTML={{
			__html: articleJsonLd({
				title: post.title,
				description: post.excerpt,
				locale,
				path: `/blog/${post.slug}`,
				publishedAt: post.date,
			}),
		}}
		type="application/ld+json"
	/>
);
