import { useLocation } from "@tanstack/react-router";
import { getPathWithoutLocale, getPrefix } from "intlayer";
import { CheckIcon } from "lucide-react";
import { useIntlayer, useLocale } from "react-intlayer";
import { Button } from "#/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu";
import { LocaleFlag } from "./locale-flag";
import { localeName } from "./locale-name";
import { isLocale } from "./locales";
import { type LocalizedTo, useLocalizedNavigate } from "./use-localized-navigate";

/**
 * The language control. Changing the language keeps the reader where they
 * are: the path is stripped of its current prefix and handed back with the
 * new one, so a French reader of an article stays on that article.
 *
 * It is a menu rather than a `<select>`, and the same one at every width.
 * The phone used to get a separate square control placed by hand beside the
 * burger, which never lined up with it, and the full-size one only appeared
 * once you had opened the menu: changing language meant going into the
 * navigation and coming back out of it.
 */
export const LocaleSelect = () => {
	const { pathname } = useLocation();
	const navigate = useLocalizedNavigate();
	const { availableLocales, locale, setLocale } = useLocale();
	const content = useIntlayer("app");
	const pathWithoutLocale = getPathWithoutLocale(pathname);
	const current = isLocale(locale) ? locale : "en";

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					aria-label={content.languages.label.value}
					size="icon"
					title={localeName(current, current)}
					variant="outline"
				>
					<LocaleFlag className="w-5 rounded-xs" locale={current} />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				{availableLocales.filter(isLocale).map((option) => (
					<DropdownMenuItem
						data-active={option === current}
						key={option}
						onClick={() => {
							setLocale(option);
							navigate({
								to: pathWithoutLocale as LocalizedTo,
								locale: getPrefix(option).localePrefix,
							});
						}}
					>
						<LocaleFlag className="w-5 rounded-xs" locale={option} />
						{localeName(option, current)}
						{option === current && <CheckIcon className="ml-auto size-4" />}
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
};
