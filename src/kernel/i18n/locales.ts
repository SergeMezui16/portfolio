/**
 * The locale vocabulary, as plain data. Nothing here imports intlayer: these
 * functions run in loaders, in the sitemap handler and in tests, where pulling
 * the whole i18n runtime in would be both slow and pointless.
 *
 * The list mirrors `intlayer.config.ts`, and `locales.test.ts` fails if the two
 * ever drift apart.
 */

export const LOCALES = ["en", "fr", "zh"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: unknown): value is Locale {
	return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/**
 * The locale a route is being rendered in. The `{-$locale}` segment is absent
 * on the default language, where `/blog` and `/en/blog` are the same page, so
 * an undefined param is not an error.
 */
export function resolveLocale(param: string | undefined): Locale {
	return isLocale(param) ? param : DEFAULT_LOCALE;
}

/**
 * A path as the router serves it for a given locale. The default language has
 * no prefix, which keeps the URLs that are already indexed working.
 */
export function localePath(locale: Locale, path = "/"): string {
	const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
	if (locale === DEFAULT_LOCALE) return clean === "" ? "/" : clean;
	return `/${locale}${clean}`;
}

/** The same path as an absolute URL, for metadata, the sitemap and the feed. */
export function absoluteUrl(origin: string, locale: Locale, path = "/"): string {
	return `${origin.replace(/\/+$/, "")}${localePath(locale, path)}`;
}

/** A date written the way the reader's language writes it. */
export function formatDate(iso: string, locale: Locale): string {
	const date = new Date(`${iso}T00:00:00Z`);
	if (Number.isNaN(date.getTime())) return iso;
	return new Intl.DateTimeFormat(locale, {
		dateStyle: "long",
		timeZone: "UTC",
	}).format(date);
}
