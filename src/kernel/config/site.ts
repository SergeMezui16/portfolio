/**
 * The few facts about the site that are not content: where it lives, who signs
 * it, and the files it links out to. Everything a visitor reads is a
 * translation and belongs in `src/contents/`; what is here is the same in every
 * language.
 */

/**
 * The canonical origin, without a trailing slash. Absolute URLs in metadata,
 * the sitemap and the feed are all built from it, so it has to be the origin
 * the site is actually served from and not an alias.
 */
export const SITE_URL = "https://sergemezui.dev";

export const AUTHOR = {
	name: "Serge Mezui",
	email: "sergemezui.dev@gmail.com",
	github: "https://github.com/SergeMezui16",
	linkedin: "https://www.linkedin.com/in/serge-mezui-127b87276",
	twitter: "https://twitter.com/serge_mezui",
	twitterHandle: "@serge_mezui",
} as const;

/** The resume, one PDF per language, served from `public/resume/`. */
const RESUME_FILES: Record<string, string> = {
	en: "serge-mezui-fullstack-dev-resume-en.pdf",
	fr: "serge-mezui-fullstack-dev-resume-fr.pdf",
};

export function resumeUrl(locale: string): string {
	return `/resume/${RESUME_FILES[locale] ?? RESUME_FILES.en}`;
}

/** The social preview image, one per language, served from `public/`. */
const SOCIAL_IMAGES: Record<string, string> = {
	en: "/en-opengraph.png",
	fr: "/fr-opengraph.png",
};

export function socialImageUrl(locale: string): string {
	return SOCIAL_IMAGES[locale] ?? SOCIAL_IMAGES.en;
}

export const GABON_WIKI: Record<string, string> = {
	en: "https://en.wikipedia.org/wiki/Gabon",
	fr: "https://fr.wikipedia.org/wiki/Gabon",
};

export function gabonWikiUrl(locale: string): string {
	return GABON_WIKI[locale] ?? GABON_WIKI.en;
}
