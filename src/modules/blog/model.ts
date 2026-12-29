import { DEFAULT_LOCALE, type Locale } from "#/kernel/i18n/locales";
import type { CompiledPost, PostHeading } from "../../../vite/markdown";

/**
 * What the blog is, independently of where its files live or how they are
 * drawn. `vite/markdown.ts` produces a `CompiledPost` per file at build time;
 * everything below is the reasoning applied to that pile — which posts a
 * reader of a given language sees, in what order, and which ones sit next to
 * each other at the bottom of a page.
 */

export type Post = CompiledPost;
export type { PostHeading };

/**
 * A post without its body. The list, the related strip and the feed all work
 * from this: shipping the rendered HTML of eight articles in the payload of a
 * page that shows none of them is the kind of waste nobody notices until the
 * blog has fifty posts.
 */
export type PostSummary = Omit<Post, "html" | "headings">;

export function summarize(post: Post): PostSummary {
	const { html: _html, headings: _headings, ...summary } = post;
	return summary;
}

/** A tag with how many posts carry it, for the filter bar. */
export interface TagCount {
	tag: string;
	count: number;
}

/**
 * A post is visible once it is not a draft and its date has arrived. Dating a
 * post in the future is how it waits for its day without a second mechanism.
 */
export function isPublished(post: PostSummary, now: Date = new Date()): boolean {
	if (post.draft) return false;
	if (!post.date) return true;
	const published = new Date(`${post.date}T00:00:00Z`);
	if (Number.isNaN(published.getTime())) return true;
	return published.getTime() <= now.getTime();
}

/** Newest first; two posts of the same day fall back to their title. */
export function byRecency(a: PostSummary, b: PostSummary): number {
	if (a.date !== b.date) return a.date < b.date ? 1 : -1;
	return a.title.localeCompare(b.title);
}

/**
 * The one version of each post a reader of `locale` should get: their own
 * language when it exists, the default language otherwise. A post nobody has
 * translated is still worth reading, and hiding it would leave a French
 * visitor with a thinner blog than an English one for no reason.
 */
export function translationsFor(
	posts: readonly Post[],
	locale: Locale,
	fallback: Locale = DEFAULT_LOCALE,
): Post[] {
	const bySlug = new Map<string, Post>();

	for (const post of posts) {
		const current = bySlug.get(post.slug);
		if (!current) {
			bySlug.set(post.slug, post);
			continue;
		}
		// The reader's own language always wins; the fallback only takes a slot
		// that nothing better has claimed.
		if (post.locale === locale) bySlug.set(post.slug, post);
		else if (current.locale !== locale && post.locale === fallback) {
			bySlug.set(post.slug, post);
		}
	}

	return [...bySlug.values()].sort(byRecency);
}

/** The posts a reader actually sees: translated, published, newest first. */
export function readablePosts(posts: readonly Post[], locale: Locale, now?: Date): Post[] {
	return translationsFor(
		posts.filter((post) => isPublished(post, now)),
		locale,
	);
}

export function filterByTag(posts: readonly Post[], tag?: string): Post[] {
	if (!tag) return [...posts];
	return posts.filter((post) => post.tags.includes(tag));
}

/** Every tag in use, most used first, then alphabetically. */
export function collectTags(posts: readonly Post[]): TagCount[] {
	const counts = new Map<string, number>();
	for (const post of posts) {
		for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
	}
	return [...counts.entries()]
		.map(([tag, count]) => ({ tag, count }))
		.sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/**
 * What to read next. Shared tags decide it, recency breaks the tie, and a post
 * with nothing in common is still offered rather than leaving the slot empty:
 * a reader who reached the bottom of a page is looking for something.
 */
export function relatedPosts(posts: readonly Post[], current: Post, limit = 3): Post[] {
	return posts
		.filter((post) => post.slug !== current.slug)
		.map((post) => ({
			post,
			shared: post.tags.filter((tag) => current.tags.includes(tag)).length,
		}))
		.sort((a, b) => b.shared - a.shared || byRecency(a.post, b.post))
		.slice(0, limit)
		.map((scored) => scored.post);
}

/**
 * The summary, nested so that an `h3` sits under the `h2` above it. A post
 * with fewer than two top-level headings gets none: a one-line table of
 * contents is noise.
 */
export interface TocEntry extends PostHeading {
	children: PostHeading[];
}

export function tableOfContents(headings: readonly PostHeading[]): TocEntry[] {
	const entries: TocEntry[] = [];
	for (const heading of headings) {
		if (heading.level === 2 || entries.length === 0) {
			entries.push({ ...heading, children: [] });
		} else {
			entries[entries.length - 1].children.push(heading);
		}
	}
	return entries.length < 2 ? [] : entries;
}
