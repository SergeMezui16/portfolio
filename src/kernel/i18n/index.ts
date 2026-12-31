/**
 * Everything the application needs to be in several languages: the vocabulary
 * (`locales`), the two navigation primitives that keep the current language
 * when moving around, and the control that changes it.
 */
export { LocaleFlag } from "./locale-flag";
export { localeName } from "./locale-name";
export { LocaleSelect } from "./locale-select";
export type { Locale } from "./locales";
export {
	absoluteUrl,
	DEFAULT_LOCALE,
	formatDate,
	isLocale,
	LOCALES,
	localePath,
	resolveLocale,
} from "./locales";
export type { To } from "./localized-link";
export { LOCALE_ROUTE, LocalizedLink } from "./localized-link";
export { useI18nHtmlAttributes } from "./use-html-attributes";
export type { LocalizedTo } from "./use-localized-navigate";
export { useLocalizedNavigate } from "./use-localized-navigate";
