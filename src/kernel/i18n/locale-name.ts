import type { Locale } from "./locales";

/**
 * What each language calls itself and the others. intlayer ships
 * `getLocaleName`, but it answers "Chinese" / "chinois" / "中文", and the
 * language offered here is Mandarin: the name of the spoken standard says
 * more to a reader than the name of the script.
 */
const NAMES: Record<Locale, Record<Locale, string>> = {
	en: { en: "English", fr: "French", zh: "Mandarin" },
	fr: { en: "Anglais", fr: "Français", zh: "Mandarin" },
	zh: { en: "英语", fr: "法语", zh: "普通话" },
};

/** The name of `target`, written in `display`. */
export function localeName(target: Locale, display: Locale): string {
	return NAMES[display][target];
}
