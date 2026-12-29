import { AUTHOR, SITE_URL, socialImageUrl } from "#/kernel/config";
import { absoluteUrl, LOCALES, type Locale, localePath } from "#/kernel/i18n/locales";

/**
 * One place that decides what a page says about itself. Every route calls
 * `pageMeta` from its `head()` rather than hand-writing tags, because the
 * parts that are easy to forget — the canonical URL, the `hreflang` pairs, the
 * Twitter card — are exactly the parts a crawler reads.
 */

export interface PageMetaInput {
	title: string;
	description: string;
	locale: Locale;
	/** The path without its locale prefix, e.g. `/blog/why-tanstack`. */
	path: string;
	/** Root-relative or absolute. Defaults to the locale's social image. */
	image?: string;
	type?: "website" | "article";
	/** `yyyy-mm-dd`, for an article. */
	publishedAt?: string;
	tags?: string[];
	/** Keeps a page out of the index — a redirect shell, an error page. */
	noIndex?: boolean;
}

export interface MetaTag {
	title?: string;
	name?: string;
	property?: string;
	content?: string;
}

export interface LinkTag {
	rel: string;
	href: string;
	hrefLang?: string;
}

function absolute(url: string): string {
	if (url.startsWith("http://") || url.startsWith("https://")) return url;
	return `${SITE_URL}${url.startsWith("/") ? url : `/${url}`}`;
}

export function pageMeta(input: PageMetaInput): {
	meta: MetaTag[];
	links: LinkTag[];
} {
	const canonical = absoluteUrl(SITE_URL, input.locale, input.path);
	const image = absolute(input.image ?? socialImageUrl(input.locale));
	const type = input.type ?? "website";

	const meta: MetaTag[] = [
		{ title: input.title },
		{ name: "description", content: input.description },
		{ property: "og:type", content: type },
		{ property: "og:title", content: input.title },
		{ property: "og:description", content: input.description },
		{ property: "og:url", content: canonical },
		{ property: "og:image", content: image },
		{ property: "og:site_name", content: AUTHOR.name },
		{ property: "og:locale", content: input.locale === "fr" ? "fr_FR" : "en_US" },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:title", content: input.title },
		{ name: "twitter:description", content: input.description },
		{ name: "twitter:image", content: image },
		{ name: "twitter:creator", content: AUTHOR.twitterHandle },
	];

	if (input.noIndex) {
		meta.push({ name: "robots", content: "noindex, nofollow" });
	}

	if (type === "article") {
		if (input.publishedAt) {
			meta.push({ property: "article:published_time", content: input.publishedAt });
		}
		meta.push({ property: "article:author", content: AUTHOR.name });
		for (const tag of input.tags ?? []) {
			meta.push({ property: "article:tag", content: tag });
		}
	}

	const links: LinkTag[] = [{ rel: "canonical", href: canonical }];

	// Every translation of this page points at every other one, itself
	// included — which is what the specification asks for — plus the
	// `x-default` a search engine uses when it cannot guess.
	for (const locale of LOCALES) {
		links.push({
			rel: "alternate",
			hrefLang: locale,
			href: absoluteUrl(SITE_URL, locale, input.path),
		});
	}
	links.push({
		rel: "alternate",
		hrefLang: "x-default",
		href: absoluteUrl(SITE_URL, "en", input.path),
	});

	return { meta, links };
}

/** The JSON-LD a search engine reads for an article. */
export function articleJsonLd(input: {
	title: string;
	description: string;
	locale: Locale;
	path: string;
	publishedAt: string;
	image?: string;
}): string {
	return JSON.stringify({
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: input.title,
		description: input.description,
		datePublished: input.publishedAt,
		inLanguage: input.locale,
		image: absolute(input.image ?? socialImageUrl(input.locale)),
		mainEntityOfPage: absoluteUrl(SITE_URL, input.locale, input.path),
		author: {
			"@type": "Person",
			name: AUTHOR.name,
			url: SITE_URL,
		},
	});
}

/** Where a locale's home page lives, for the sitemap and the language switcher. */
export function homeUrl(locale: Locale): string {
	return `${SITE_URL}${localePath(locale)}`;
}
