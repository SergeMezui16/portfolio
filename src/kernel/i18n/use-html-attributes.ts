import { getHTMLTextDir } from "intlayer";
import { useEffect } from "react";
import { useLocale } from "react-intlayer";

/**
 * Keeps `<html lang>` and `<html dir>` in step with the language being read.
 * The server renders the right value from the route param; this only matters
 * for a client-side navigation between two languages, where the document
 * element is never re-rendered.
 */
export const useI18nHtmlAttributes = () => {
	const { locale } = useLocale();

	useEffect(() => {
		document.documentElement.lang = locale;
		document.documentElement.dir = getHTMLTextDir(locale);
	}, [locale]);
};
