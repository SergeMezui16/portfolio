import type { FunctionComponent } from "react";
import { FlagEn, FlagFr, FlagZh } from "#/components/flags";
import type { IconProps } from "#/components/icons";
import { DEFAULT_LOCALE, isLocale, type Locale } from "./locales";

const FLAGS: Record<Locale, FunctionComponent<IconProps>> = {
	en: FlagEn,
	fr: FlagFr,
	zh: FlagZh,
};

/**
 * The flag of a language, by its code. A single table rather than a ternary in
 * each control: adding a fourth language should be one line here and nothing
 * anywhere else.
 */
export function LocaleFlag({ locale, ...props }: IconProps & { locale: string }) {
	const Flag = FLAGS[isLocale(locale) ? locale : DEFAULT_LOCALE];
	return <Flag {...props} />;
}
