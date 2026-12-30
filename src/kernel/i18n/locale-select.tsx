import { useLocation } from "@tanstack/react-router";
import { getLocaleName, getPathWithoutLocale, getPrefix } from "intlayer";
import { useIntlayer, useLocale } from "react-intlayer";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "#/components/ui/select";
import { cn } from "#/lib/utils";
import { LocaleFlag } from "./locale-flag";
import { type LocalizedTo, useLocalizedNavigate } from "./use-localized-navigate";

/**
 * The language control. Changing the language keeps the reader where they
 * are: the path is stripped of its current prefix and handed back with the
 * new one, so a French reader of an article stays on that article.
 *
 * `compact` renders the flag alone. The header on a phone has room for a
 * square control and not for a 150 px wide one, and with three languages a
 * tap-to-cycle toggle would make a Chinese reader pass through French to get
 * back to English.
 */
export const LocaleSelect = ({ compact = false }: { compact?: boolean }) => {
	const { pathname } = useLocation();
	const navigate = useLocalizedNavigate();
	const { availableLocales, locale, setLocale } = useLocale();
	const content = useIntlayer("app");
	const pathWithoutLocale = getPathWithoutLocale(pathname);

	return (
		<Select
			value={locale}
			onValueChange={(value) => {
				setLocale(value);
				navigate({
					to: pathWithoutLocale as LocalizedTo,
					locale: getPrefix(value).localePrefix,
				});
			}}
		>
			<SelectTrigger
				aria-label={content.languages.label.value}
				className={cn(
					"flex items-center gap-2",
					compact
						? "size-10 justify-center px-0 [&>svg:last-child]:hidden"
						: "w-37.5 justify-between",
				)}
				title={getLocaleName(locale, locale)}
			>
				{compact ? <LocaleFlag className="w-6" locale={locale} /> : <SelectValue />}
			</SelectTrigger>
			<SelectContent align="end">
				<SelectGroup>
					{availableLocales.map((localeEl) => (
						<SelectItem key={localeEl} value={localeEl}>
							<LocaleFlag className="w-6" locale={localeEl} /> {getLocaleName(localeEl, locale)}
						</SelectItem>
					))}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
};
