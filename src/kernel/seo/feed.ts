import { SITE_URL } from "#/kernel/config";
import { absoluteUrl, LOCALES, type Locale } from "#/kernel/i18n/locales";

/**
 * The two documents written for machines: the sitemap and the RSS feed. Both
 * are plain strings built here and served by a route handler, so the escaping
 * rules live in one file that a test can hold to account.
 */

export function escapeXml(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

export interface SitemapEntry {
	/** The path without its locale prefix, e.g. `/blog`. */
	path: string;
	/** `yyyy-mm-dd`, when it is known. */
	lastModified?: string;
	/** The languages this page exists in. Defaults to all of them. */
	locales?: readonly Locale[];
}

/**
 * One `<url>` per language per page, each listing every translation of
 * itself. A crawler that lands on the French article then knows the English
 * one is the same page and not a duplicate.
 */
export function renderSitemap(entries: readonly SitemapEntry[]): string {
	const urls: string[] = [];

	for (const entry of entries) {
		const locales = entry.locales ?? LOCALES;
		for (const locale of locales) {
			const alternates = locales
				.map(
					(other) =>
						`\n\t\t<xhtml:link rel="alternate" hreflang="${other}" href="${escapeXml(
							absoluteUrl(SITE_URL, other, entry.path),
						)}" />`,
				)
				.join("");
			const lastmod = entry.lastModified ? `\n\t\t<lastmod>${entry.lastModified}</lastmod>` : "";
			urls.push(
				`\t<url>\n\t\t<loc>${escapeXml(
					absoluteUrl(SITE_URL, locale, entry.path),
				)}</loc>${lastmod}${alternates}\n\t</url>`,
			);
		}
	}

	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}

export interface FeedItem {
	title: string;
	description: string;
	path: string;
	/** `yyyy-mm-dd`. */
	date: string;
	categories?: readonly string[];
}

export interface FeedInput {
	title: string;
	description: string;
	locale: Locale;
	items: readonly FeedItem[];
}

/** RFC 822, which is what RSS 2.0 asks for and what readers parse. */
function toRfc822(date: string): string {
	const parsed = new Date(`${date}T00:00:00Z`);
	return Number.isNaN(parsed.getTime()) ? new Date(0).toUTCString() : parsed.toUTCString();
}

export function renderFeed(input: FeedInput): string {
	const channelUrl = absoluteUrl(SITE_URL, input.locale, "/blog");
	const feedUrl = absoluteUrl(SITE_URL, input.locale, "/rss.xml");

	const items = input.items
		.map((item) => {
			const link = absoluteUrl(SITE_URL, input.locale, item.path);
			const categories = (item.categories ?? [])
				.map((category) => `\n\t\t\t<category>${escapeXml(category)}</category>`)
				.join("");
			return `\t\t<item>
			<title>${escapeXml(item.title)}</title>
			<link>${escapeXml(link)}</link>
			<guid isPermaLink="true">${escapeXml(link)}</guid>
			<pubDate>${toRfc822(item.date)}</pubDate>
			<description>${escapeXml(item.description)}</description>${categories}
		</item>`;
		})
		.join("\n");

	return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>${escapeXml(input.title)}</title>
		<link>${escapeXml(channelUrl)}</link>
		<description>${escapeXml(input.description)}</description>
		<language>${input.locale}</language>
		<atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${items}
	</channel>
</rss>
`;
}
