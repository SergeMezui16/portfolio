import { useLocation } from "@tanstack/react-router";
import { getLocaleName, getPathWithoutLocale, getPrefix } from "intlayer";
import { useLocale } from "react-intlayer";
import { FlagEn, FlagFr } from "#/components/flags";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "#/components/ui/select";
import { type LocalizedTo, useLocalizedNavigate } from "./use-localized-navigate";

/**
 * The language control. Changing the language keeps the reader where they
 * are: the path is stripped of its current prefix and handed back with the
 * new one, so a French reader of an article stays on that article.
 */
export const LocaleSelect = () => {
	const { pathname } = useLocation();
	const navigate = useLocalizedNavigate();
	const { availableLocales, locale, setLocale } = useLocale();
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
				aria-label={getLocaleName(locale, locale)}
				className="flex w-37.5 items-center justify-between gap-2"
			>
				<SelectValue />
			</SelectTrigger>
			<SelectContent>
				<SelectGroup>
					{availableLocales.map((localeEl) => {
						const Flag = localeEl === "fr" ? FlagFr : FlagEn;
						return (
							<SelectItem key={localeEl} value={localeEl}>
								<Flag className="w-6" /> {getLocaleName(localeEl, locale)}
							</SelectItem>
						);
					})}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
};
