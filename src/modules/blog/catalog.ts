import { DEFAULT_LOCALE, type Locale } from "#/kernel/i18n/locales";
import {
	collectTags,
	filterByTag,
	isPublished,
	type Post,
	type PostSummary,
	readablePosts,
	relatedPosts,
	summarize,
} from "./model";

/**
 * Where the posts come from. `vite/markdown.ts` has already turned every file
 * under `content/blog/` into data, so this module only has to gather them.
 * It is the single place in the application that knows the articles are files
 * at all.
 */

const modules = import.meta.glob<Post>("/content/blog/*.md", {
	eager: true,
	import: "default",
});

/** Every post in every language, drafts and future dates included. */
export const ALL_POSTS: readonly Post[] = Object.values(modules);

/** What a reader of `locale` sees on the list, optionally narrowed to a tag. */
export function listPosts(locale: Locale, tag?: string): PostSummary[] {
	return filterByTag(readablePosts(ALL_POSTS, locale), tag).map(summarize);
}

/** The tags worth offering as a filter, counted over what the reader can see. */
export function listTags(locale: Locale) {
	return collectTags(readablePosts(ALL_POSTS, locale));
}

/**
 * One post, in the reader's language if it was translated. Returns undefined
 * for a slug nobody wrote, which the route turns into a 404.
 */
export function findPost(slug: string, locale: Locale): Post | undefined {
	const candidates = ALL_POSTS.filter((post) => post.slug === slug && isPublished(post));
	return (
		candidates.find((post) => post.locale === locale) ??
		candidates.find((post) => post.locale === DEFAULT_LOCALE) ??
		candidates[0]
	);
}

/** The languages a given post exists in, for the language switcher and hreflang. */
export function localesOf(slug: string): Locale[] {
	return ALL_POSTS.filter((post) => post.slug === slug && isPublished(post)).map(
		(post) => post.locale as Locale,
	);
}

/** What to read next, chosen among what this reader can actually read. */
export function suggestionsFor(post: Post, locale: Locale, limit = 3): PostSummary[] {
	return relatedPosts(readablePosts(ALL_POSTS, locale), post, limit).map(summarize);
}

/**
 * One row per article, whatever its languages, which is what the sitemap
 * iterates over. The date is the most recent of its translations, because that
 * is when
 * the page a crawler sees last changed.
 */
export function publishedArticles(): {
	slug: string;
	date: string;
	locales: Locale[];
}[] {
	const rows = new Map<string, { slug: string; date: string; locales: Locale[] }>();

	for (const post of ALL_POSTS) {
		if (!isPublished(post)) continue;
		const row = rows.get(post.slug);
		if (!row) {
			rows.set(post.slug, {
				slug: post.slug,
				date: post.date,
				locales: [post.locale as Locale],
			});
			continue;
		}
		row.locales.push(post.locale as Locale);
		if (post.date > row.date) row.date = post.date;
	}

	return [...rows.values()].sort((a, b) => (a.date < b.date ? 1 : -1));
}
